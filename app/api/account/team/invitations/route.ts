import { and, eq, gt, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { invitation } from "@/lib/db/schema";import { sessionUser } from "@/lib/auth/session";
import { can, type Role } from "@/lib/auth/roles";
import { inviteMember, membershipFor } from "@/lib/team";

export const dynamic = "force-dynamic";

const TEAM_ROLES: Role[] = ["admin", "support"];

export async function POST(request: Request) {
  const current = await sessionUser(request);
  if (!current) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const membership = await membershipFor(current.id);
  if (!membership) return Response.json({ error: "没有团队。" }, { status: 404 });
  if (!can(membership.role, "manage_team")) {
    return Response.json({ error: "没有邀请成员的权限。" }, { status: 403 });
  }

  let email = "";
  let role: Role = "support";
  try {
    const body = (await request.json()) as { email?: string; role?: string };
    email = body.email?.trim().toLowerCase() ?? "";
    if (body.role && TEAM_ROLES.includes(body.role as Role)) role = body.role as Role;
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return Response.json({ error: "邮箱格式不正确。" }, { status: 400 });
  }

  const db = getDb();
  const duplicate = await db
    .select({ id: invitation.id })
    .from(invitation)
    .where(
      and(
        eq(invitation.organizationId, membership.organizationId),
        eq(invitation.email, email),
        isNull(invitation.acceptedAt),
        gt(invitation.expiresAt, new Date()),
      ),
    )
    .limit(1);
  if (duplicate.length > 0) {
    return Response.json({ error: "该邮箱已有未接受的邀请。" }, { status: 409 });
  }

  const result = await inviteMember(membership.organizationId, email, role);
  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return Response.json(
    {
      invitation: result.invitation,
      acceptUrl: `${base}/account/team?invite=${encodeURIComponent(result.invitation.token)}`,
    },
    { status: 201 },
  );
}

export async function DELETE(request: Request) {
  const current = await sessionUser(request);
  if (!current) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const membership = await membershipFor(current.id);
  if (!membership) return Response.json({ error: "没有团队。" }, { status: 404 });
  if (!can(membership.role, "manage_team")) {
    return Response.json({ error: "没有撤销邀请的权限。" }, { status: 403 });
  }

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "缺少邀请 id。" }, { status: 400 });

  const db = getDb();
  await db
    .delete(invitation)
    .where(and(eq(invitation.id, id), eq(invitation.organizationId, membership.organizationId)));
  return Response.json({ ok: true });
}
