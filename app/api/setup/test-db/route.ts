import { isPostgresUrl, probeDatabase } from "@/lib/setup";
import { fail, messageOf, setupGuard } from "@/lib/setup/http";

export const dynamic = "force-dynamic";

/** 只连接不写入，供向导的「测试连接」使用。 */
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
    const probe = await probeDatabase(url);
    return Response.json({ ok: true, ...probe });
  } catch (error) {
    return fail(messageOf(error), 502);
  }
}
