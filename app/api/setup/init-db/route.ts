import { initializeDatabase, isPostgresUrl } from "@/lib/setup";
import { fail, messageOf, setupGuard } from "@/lib/setup/http";

export const dynamic = "force-dynamic";

/** 建扩展并执行迁移。可重复调用，已存在的表不会重复创建。 */
export async function POST(request: Request) {
  const blocked = setupGuard(request);
  if (blocked) return blocked;

  let url = "";
  try {
    url = String(((await request.json()) as { url?: string }).url ?? "").trim();
  } catch {
    return fail("请求格式不正确。");
  }
  if (!isPostgresUrl(url)) {
    return fail("请填写以 postgres:// 开头的连接串。");
  }

  try {
    const result = await initializeDatabase(url);
    return Response.json({ ok: true, ...result });
  } catch (error) {
    return fail(messageOf(error), 500);
  }
}
