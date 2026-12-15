import { envDatabaseUrl } from "@/lib/config";
import { initializeDatabase, isPostgresUrl } from "@/lib/setup";
import { fail, messageOf, setupGuard } from "@/lib/setup/http";

export const dynamic = "force-dynamic";

/** 建扩展并执行迁移。可重复调用，已存在的表不会重复创建；环境变量优先。 */
export async function POST(request: Request) {
  const blocked = setupGuard(request);
  if (blocked) return blocked;

  let body: { url?: string } = {};
  try {
    body = ((await request.json()) as { url?: string }) ?? {};
  } catch {
    // 环境变量已配置时允许空请求体。
  }

  const fromEnv = envDatabaseUrl();
  const url = fromEnv || String(body.url ?? "").trim();
  if (!isPostgresUrl(url)) {
    return fail(
      fromEnv
        ? "环境变量 DATABASE_URL 不是合法的 PostgreSQL 连接串。"
        : "未找到 DATABASE_URL，请先在环境变量中配置数据库连接串。",
    );
  }

  try {
    const result = await initializeDatabase(url);
    return Response.json({ ok: true, source: fromEnv ? "env" : "form", ...result });
  } catch (error) {
    return fail(messageOf(error), 500);
  }
}
