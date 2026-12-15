import { desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { entitlement, member, organization, user } from "@/lib/db/schema";
import { can } from "@/lib/auth/roles";
import { sessionStaff } from "@/lib/auth/staff";
import { recordAdminAudit } from "@/lib/admin/audit";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const staff = await sessionStaff(request.headers);
  if (!staff) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!staff.user.twoFactorEnabled) {
    return Response.json({ error: "需要先绑定两步验证。" }, { status: 403 });
  }

  const db = getDb();
  const [users, entitlements, memberships] = await Promise.all([
    db
      .select({
        id: user.id,
        email: user.email,
        name: user.name,
        staffRole: user.staffRole,
        createdAt: user.createdAt,
      })
      .from(user)
      .orderBy(desc(user.createdAt))
      .limit(200),
    db.select().from(entitlement).orderBy(desc(entitlement.createdAt)),
    db
      .select({
        userId: member.userId,
        organizationId: member.organizationId,
        organizationName: organization.name,
        role: member.role,
      })
      .from(member)
      .innerJoin(organization, eq(member.organizationId, organization.id)),
  ]);

  const entitlementsByUser = new Map<string, typeof entitlements>();
  for (const row of entitlements) {
    if (!row.userId) continue;
    const list = entitlementsByUser.get(row.userId) ?? [];
    list.push(row);
    entitlementsByUser.set(row.userId, list);
  }
  const membershipByUser = new Map(memberships.map((row) => [row.userId, row]));

  return Response.json({
    users: users.map((row) => ({
      ...row,
      entitlements: entitlementsByUser.get(row.id) ?? [],
      membership: membershipByUser.get(row.id) ?? null,
    })),
  });
}

export async function POST(request: Request) {
  const staff = await sessionStaff(request.headers);
  if (!staff) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!staff.user.twoFactorEnabled) {
    return Response.json({ error: "需要先绑定两步验证。" }, { status: 403 });
  }
  if (!can(staff.role, "grant")) {
    await recordAdminAudit({
      actorId: staff.user.id,
      action: "grant_entitlement_denied",
      target: "route:/api/admin/users",
      diff: { role: staff.role },
    });
    return Response.json({ error: "没有发放授权的权限。" }, { status: 403 });
  }

  let userId = "";
  let note = "";
  try {
    const body = (await request.json()) as { userId?: string; note?: string };
    userId = body.userId ?? "";
    note = body.note?.slice(0, 200) ?? "";
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!userId) return Response.json({ error: "缺少 userId。" }, { status: 400 });

  const db = getDb();
  const rows = await db
    .insert(entitlement)
    .values({
      userId,
      scope: "pro",
      source: "manual",
      expiresAt: null,
    })
    .returning({ id: entitlement.id });

  await recordAdminAudit({
    actorId: staff.user.id,
    action: "grant_entitlement",
    target: `user:${userId}`,
    diff: { entitlementId: rows[0]?.id, note },
  });

  return Response.json({ ok: true, entitlementId: rows[0]?.id }, { status: 201 });
}

export async function DELETE(request: Request) {
  const staff = await sessionStaff(request.headers);
  if (!staff) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!can(staff.role, "revoke")) {
    await recordAdminAudit({
      actorId: staff.user.id,
      action: "revoke_entitlement_denied",
      target: "route:/api/admin/users",
      diff: { role: staff.role },
    });
    return Response.json({ error: "没有撤销授权的权限。" }, { status: 403 });
  }

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "缺少授权 id。" }, { status: 400 });

  const db = getDb();
  const rows = await db
    .update(entitlement)
    .set({ revokedAt: new Date() })
    .where(eq(entitlement.id, id))
    .returning({ userId: entitlement.userId });

  await recordAdminAudit({
    actorId: staff.user.id,
    action: "revoke_entitlement",
    target: `entitlement:${id}`,
    diff: { userId: rows[0]?.userId ?? null },
  });

  return Response.json({ ok: true });
}
