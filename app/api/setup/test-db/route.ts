import { envDatabaseUrl } from "@/lib/config";
import { isPostgresUrl, probeDatabase } from "@/lib/setup";
import { fail, messageOf, setupGuard } from "@/lib/setup/http";

export const dynamic = "force-dynamic";

/** 只连接不写入，供向导的「测试连接」使用；环境变量优先。 */
export async function POST(request: Request) {
  const blocked = setupGuard(request);
  if (blocked) return blocked;

  let body: { url?: string } = {};
  try {
    body = ((await request.json()) as { url?: string }) ?? {};
  } catch {
    // 环境变量已配置时允许空请求体，只做连通性检测。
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
    const probe = await probeDatabase(url);
    return Response.json({ ok: true, source: fromEnv ? "env" : "form", ...probe });
  } catch (error) {
    return fail(messageOf(error), 502);
  }
}
