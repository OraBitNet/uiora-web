import { desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { member, organization, user } from "@/lib/db/schema";
import { sessionStaff } from "@/lib/auth/staff";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const staff = await sessionStaff(request.headers);
  if (!staff) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!staff.user.twoFactorEnabled) {
    return Response.json({ error: "需要先绑定两步验证。" }, { status: 403 });
  }

  const db = getDb();
  const [users, memberships] = await Promise.all([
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

  const membershipByUser = new Map(memberships.map((row) => [row.userId, row]));

  return Response.json({
    users: users.map((row) => ({
      ...row,
      membership: membershipByUser.get(row.id) ?? null,
    })),
  });
}
