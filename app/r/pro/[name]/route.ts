import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { deliveryLog, item, itemFile, itemVersion } from "@/lib/db/schema";
import { findTokenOwner, hasProAccess } from "@/lib/entitlements/access";
import { consumeToken } from "@/lib/rate-limit";
import { bearerFrom } from "@/lib/tokens";
import proRegistry from "@/content/generated/pro-registry.json";

export const dynamic = "force-dynamic";

const CORS_HEADERS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "Authorization",
};

function unauthorized(message: string) {
  return new Response(JSON.stringify({ error: message }), {
    status: 401,
    headers: {
      "content-type": "application/json",
      "www-authenticate": 'Bearer resource_metadata="/.well-known/oauth-protected-resource"',
      ...CORS_HEADERS,
    },
  });
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name: raw } = await params;
  const name = raw.replace(/\.json$/, "");
  const token = bearerFrom(request);
  if (!token) return unauthorized("A Pro token is required.");

  const owner = await findTokenOwner(token);
  if (!owner) return unauthorized("Invalid or revoked token.");

  const limit = consumeToken(owner.tokenId);
  if (!limit.allowed) {
    return new Response(JSON.stringify({ error: "Rate limit exceeded." }), {
      status: 429,
      headers: {
        "content-type": "application/json",
        "retry-after": String(limit.retryAfterSeconds),
        ...CORS_HEADERS,
      },
    });
  }

  if (!(await hasProAccess(owner.userId))) {
    return new Response(JSON.stringify({ error: "Pro plan required." }), {
      status: 403,
      headers: { "content-type": "application/json", ...CORS_HEADERS },
    });
  }

  const db = getDb();

  if (name === "registry") {
    const rows = await db
      .select({
        name: item.name,
        kind: item.kind,
        tier: item.tier,
        status: item.status,
        title: item.title,
        description: item.description,
      })
      .from(item)
      .where(eq(item.tier, "pro"));
    return Response.json(
      {
        name: "uiora-pro",
        homepage: "https://ui.orabit.net",
        items: rows.map((row) => ({
          ...row,
          type:
            row.kind === "block" || row.kind === "screen"
              ? "registry:block"
              : "registry:ui",
        })),
      },
      { headers: CORS_HEADERS },
    );
  }

  const itemRows = await db
    .select()
    .from(item)
    .where(and(eq(item.name, name), eq(item.tier, "pro")))
    .limit(1);
  const current = itemRows[0];
  if (!current) {
    return new Response(JSON.stringify({ error: `Unknown Pro item: ${name}` }), {
      status: 404,
      headers: { "content-type": "application/json", ...CORS_HEADERS },
    });
  }

  const versions = await db
    .select()
    .from(itemVersion)
    .where(eq(itemVersion.itemId, current.id))
    .orderBy(desc(itemVersion.publishedAt))
    .limit(1);
  const version = versions[0];
  if (!version) {
    return new Response(JSON.stringify({ error: `No published version for ${name}` }), {
      status: 404,
      headers: { "content-type": "application/json", ...CORS_HEADERS },
    });
  }

  const files = await db
    .select()
    .from(itemFile)
    .where(eq(itemFile.itemVersionId, version.id));
  // 依赖与文件类型属于公开安装元数据，不进数据库；随 Pro 产物一起生成后在这里合并。
  const meta = proRegistry.items.find((entry) => entry.name === current.name);
  const fileTypes = new Map(
    (meta?.files ?? []).map((file) => [file.target ?? file.path, file.type]),
  );

  await db.insert(deliveryLog).values({
    userId: owner.userId,
    tokenId: owner.tokenId,
    itemName: current.name,
    version: version.version,
  });

  return Response.json(
    {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: current.name,
      type: current.kind === "block" || current.kind === "screen" ? "registry:block" : "registry:ui",
      tier: "pro",
      status: current.status,
      title: current.title,
      description: current.description,
      contract: current.contract ?? null,
      dependencies: meta?.dependencies ?? [],
      registryDependencies: meta?.registryDependencies ?? [],
      files: files.map((file) => ({
        path: file.path,
        target: file.target,
        type: fileTypes.get(file.target) ?? "registry:ui",
        content: file.content,
      })),
    },
    { headers: { "cache-control": "no-store", ...CORS_HEADERS } },
  );
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
