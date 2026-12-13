import { and, desc, eq, gt, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { invitation, member, user } from "@/lib/db/schema";
import { sessionUser } from "@/lib/auth/session";
import { createOrganizationForUser, membershipFor, seatUsage } from "@/lib/team";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const current = await sessionUser(request);
  if (!current) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const membership = await membershipFor(current.id);
  if (!membership) {
    return Response.json({ membership: null, members: [], invitations: [], usage: null });
  }

  const db = getDb();
  const [members, invites, usage] = await Promise.all([
    db
      .select({
        id: member.id,
        userId: member.userId,
        role: member.role,
        email: user.email,
        name: user.name,
        createdAt: member.createdAt,
      })
      .from(member)
      .innerJoin(user, eq(member.userId, user.id))
      .where(eq(member.organizationId, membership.organizationId)),
    db
      .select({
        id: invitation.id,
        email: invitation.email,
        role: invitation.role,
        expiresAt: invitation.expiresAt,
        createdAt: invitation.createdAt,
      })
      .from(invitation)
      .where(
        and(
          eq(invitation.organizationId, membership.organizationId),
          isNull(invitation.acceptedAt),
          gt(invitation.expiresAt, new Date()),
        ),
      )
      .orderBy(desc(invitation.createdAt)),
    seatUsage(membership.organizationId),
  ]);

  return Response.json({ membership, members, invitations: invites, usage });
}

export async function POST(request: Request) {
  const current = await sessionUser(request);
  if (!current) return Response.json({ error: "Unauthorized" }, { status: 401 });

  let name = "我的团队";
  try {
    const body = (await request.json()) as { name?: string };
    if (body.name?.trim()) name = body.name.trim().slice(0, 60);
  } catch {
    // 名称可选，使用默认值。
  }

  const result = await createOrganizationForUser(current.id, name);
  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }
  return Response.json(result, { status: 201 });
}
