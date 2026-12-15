import { headers } from "next/headers";
import { getAuth } from "@/lib/auth";
import { staffRoleFor } from "@/lib/auth/staff";

export const dynamic = "force-dynamic";

/** 登录后的分流依据：只返回当前会话自己的员工角色。 */
export async function GET() {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) return Response.json({ signedIn: false, role: null });
  const role = await staffRoleFor(session.user.id);
  return Response.json({ signedIn: true, role });
}
