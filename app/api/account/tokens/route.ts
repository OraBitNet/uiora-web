import { and, desc, eq, isNull } from "drizzle-orm";
import { getAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { apiToken } from "@/lib/db/schema";
import { generateApiToken } from "@/lib/tokens";

export const dynamic = "force-dynamic";

const MAX_ACTIVE_TOKENS = 3;

async function currentUserId(request: Request): Promise<string | null> {
  const session = await getAuth().api.getSession({ headers: request.headers });
  return session?.user?.id ?? null;
}

export async function GET(request: Request) {
  const userId = await currentUserId(request);
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();
  const rows = await db
    .select({
      id: apiToken.id,
      name: apiToken.name,
      prefix: apiToken.prefix,
      lastUsedAt: apiToken.lastUsedAt,
      createdAt: apiToken.createdAt,
    })
    .from(apiToken)
    .where(and(eq(apiToken.userId, userId), isNull(apiToken.revokedAt)))
    .orderBy(desc(apiToken.createdAt));

  return Response.json({ tokens: rows, limit: MAX_ACTIVE_TOKENS });
}

export async function POST(request: Request) {
  const userId = await currentUserId(request);
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  let name = "token";
  try {
    const body = (await request.json()) as { name?: string };
    if (body.name?.trim()) name = body.name.trim().slice(0, 60);
  } catch {
    // 名称可选，解析失败时使用默认值。
  }

  const db = getDb();
  const active = await db
    .select({ id: apiToken.id })
    .from(apiToken)
    .where(and(eq(apiToken.userId, userId), isNull(apiToken.revokedAt)));

  if (active.length >= MAX_ACTIVE_TOKENS) {
    return Response.json(
      { error: `每个账户最多 ${MAX_ACTIVE_TOKENS} 个有效令牌，请先撤销一个。` },
      { status: 409 },
    );
  }

  const token = generateApiToken();
  const inserted = await db
    .insert(apiToken)
    .values({
      userId,
      name,
      prefix: token.prefix,
      tokenHash: token.hash,
    })
    .returning({ id: apiToken.id, createdAt: apiToken.createdAt });

  return Response.json(
    {
      id: inserted[0]?.id,
      name,
      prefix: token.prefix,
      // 明文只在创建时返回一次。
      token: token.plain,
      createdAt: inserted[0]?.createdAt,
    },
    { status: 201 },
  );
}

export async function DELETE(request: Request) {
  const userId = await currentUserId(request);
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Missing token id" }, { status: 400 });

  const db = getDb();
  await db
    .update(apiToken)
    .set({ revokedAt: new Date() })
    .where(and(eq(apiToken.id, id), eq(apiToken.userId, userId)));

  return Response.json({ ok: true });
}
