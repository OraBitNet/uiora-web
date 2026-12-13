import { sessionUser } from "@/lib/auth/session";
import { acceptInvitation } from "@/lib/team";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const current = await sessionUser(request);
  if (!current) return Response.json({ error: "请先登录。" }, { status: 401 });

  let token = "";
  try {
    const body = (await request.json()) as { token?: string };
    token = body.token?.trim() ?? "";
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!token) return Response.json({ error: "缺少邀请令牌。" }, { status: 400 });

  const result = await acceptInvitation(token, current.id);
  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }
  return Response.json(result);
}
