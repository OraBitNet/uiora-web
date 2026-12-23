import { randomBytes } from "node:crypto";
import { and, count, eq, gt, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { invitation, member, organization } from "@/lib/db/schema";
import type { Role } from "@/lib/auth/roles";

const DEFAULT_TEAM_SEAT_LIMIT = 10;

export interface TeamMembership {
  organizationId: string;
  organizationName: string;
  role: Role;
  seatLimit: number;
}

export async function membershipFor(userId: string): Promise<TeamMembership | null> {
  const db = getDb();
  const rows = await db
    .select({
      organizationId: organization.id,
      organizationName: organization.name,
      role: member.role,
      seatLimit: organization.seatLimit,
    })
    .from(member)
    .innerJoin(organization, eq(member.organizationId, organization.id))
    .where(eq(member.userId, userId))
    .limit(1);
  return rows[0] ?? null;
}

export async function seatUsage(organizationId: string) {
  const db = getDb();
  const [memberRows, inviteRows] = await Promise.all([
    db.select({ value: count() }).from(member).where(eq(member.organizationId, organizationId)),
    db
      .select({ value: count() })
      .from(invitation)
      .where(
        and(
          eq(invitation.organizationId, organizationId),
          isNull(invitation.acceptedAt),
          gt(invitation.expiresAt, new Date()),
        ),
      ),
  ]);
  return {
    members: Number(memberRows[0]?.value ?? 0),
    pendingInvites: Number(inviteRows[0]?.value ?? 0),
  };
}

export async function createOrganizationForUser(userId: string, name: string) {
  const db = getDb();
  const existing = await membershipFor(userId);
  if (existing) {
    return { error: "你已经属于一个团队。" as const, status: 409 };
  }

  const seatLimit = DEFAULT_TEAM_SEAT_LIMIT;

  const slug = `${name
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "team"}-${randomBytes(3).toString("hex")}`;

  const created = await db.transaction(async (tx) => {
    const orgRows = await tx
      .insert(organization)
      .values({ name, slug, seatLimit })
      .returning();
    const org = orgRows[0];
    if (!org) throw new Error("Failed to create organization.");
    await tx.insert(member).values({
      organizationId: org.id,
      userId,
      role: "owner",
    });
    return org;
  });

  return { organization: created, seatLimit };
}

export async function inviteMember(
  organizationId: string,
  email: string,
  role: Role,
) {
  const db = getDb();
  const orgRows = await db
    .select({ seatLimit: organization.seatLimit })
    .from(organization)
    .where(eq(organization.id, organizationId))
    .limit(1);
  const seatLimit = orgRows[0]?.seatLimit ?? DEFAULT_TEAM_SEAT_LIMIT;
  const usage = await seatUsage(organizationId);
  if (usage.members + usage.pendingInvites >= seatLimit) {
    return { error: `席位已满（${seatLimit}），请先移除成员或撤销邀请。` as const, status: 409 };
  }

  const token = randomBytes(24).toString("base64url");
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const rows = await db
    .insert(invitation)
    .values({ organizationId, email, role, token, expiresAt })
    .returning();
  const invitationRow = rows[0];
  if (!invitationRow) throw new Error("Failed to create invitation.");
  return { invitation: invitationRow, seatLimit, usage };
}

export async function acceptInvitation(token: string, userId: string) {
  const db = getDb();
  const rows = await db
    .select()
    .from(invitation)
    .where(
      and(
        eq(invitation.token, token),
        isNull(invitation.acceptedAt),
        gt(invitation.expiresAt, new Date()),
      ),
    )
    .limit(1);
  const invite = rows[0];
  if (!invite) return { error: "邀请无效或已过期。" as const, status: 404 };

  const already = await db
    .select({ id: member.id })
    .from(member)
    .where(and(eq(member.organizationId, invite.organizationId), eq(member.userId, userId)))
    .limit(1);
  if (already.length === 0) {
    const usage = await seatUsage(invite.organizationId);
    const orgRows = await db
      .select({ seatLimit: organization.seatLimit })
      .from(organization)
      .where(eq(organization.id, invite.organizationId))
      .limit(1);
    if (usage.members >= (orgRows[0]?.seatLimit ?? DEFAULT_TEAM_SEAT_LIMIT)) {
      return { error: "团队席位已满。" as const, status: 409 };
    }
    await db.insert(member).values({
      organizationId: invite.organizationId,
      userId,
      role: invite.role,
    });
  }
  await db.update(invitation).set({ acceptedAt: new Date() }).where(eq(invitation.id, invite.id));
  return { ok: true, organizationId: invite.organizationId };
}
