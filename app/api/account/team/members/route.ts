import { and, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { member } from "@/lib/db/schema";
import { sessionUser } from "@/lib/auth/session";
import { can } from "@/lib/auth/roles";
import { membershipFor } from "@/lib/team";

export const dynamic = "force-dynamic";

export async function DELETE(request: Request) {
  const current = await sessionUser(request);
  if (!current) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const membership = await membershipFor(current.id);
  if (!membership) return Response.json({ error: "没有团队。" }, { status: 404 });
  if (!can(membership.role, "manage_team")) {
    return Response.json({ error: "没有移除成员的权限。" }, { status: 403 });
  }

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "缺少成员 id。" }, { status: 400 });

  const db = getDb();
  const target = await db
    .select({ id: member.id, role: member.role, userId: member.userId })
    .from(member)
    .where(and(eq(member.id, id), eq(member.organizationId, membership.organizationId)))
    .limit(1);

  if (!target[0]) return Response.json({ error: "成员不存在。" }, { status: 404 });
  if (target[0].role === "owner") {
    return Response.json({ error: "不能移除团队所有者。" }, { status: 400 });
  }

  await db.delete(member).where(eq(member.id, id));
  return Response.json({ ok: true });
}
