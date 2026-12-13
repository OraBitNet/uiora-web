import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { apiToken, entitlement, member } from "@/lib/db/schema";
import { isActive, type EntitlementState } from "@/lib/entitlements";
import { hashToken } from "@/lib/tokens";

export interface TokenOwner {
  tokenId: string;
  userId: string;
}

export async function findTokenOwner(plainToken: string): Promise<TokenOwner | null> {
  const db = getDb();
  const rows = await db
    .select({ tokenId: apiToken.id, userId: apiToken.userId })
    .from(apiToken)
    .where(and(eq(apiToken.tokenHash, hashToken(plainToken)), isNull(apiToken.revokedAt)))
    .limit(1);
  return rows[0] ?? null;
}

export async function proEntitlementsFor(userId: string): Promise<EntitlementState[]> {
  const db = getDb();
  const direct = await db
    .select({
      scope: entitlement.scope,
      expiresAt: entitlement.expiresAt,
      revokedAt: entitlement.revokedAt,
    })
    .from(entitlement)
    .where(eq(entitlement.userId, userId));

  const memberships = await db
    .select({ organizationId: member.organizationId })
    .from(member)
    .where(eq(member.userId, userId));

  const viaOrg: EntitlementState[] = [];
  for (const { organizationId } of memberships) {
    const rows = await db
      .select({
        scope: entitlement.scope,
        expiresAt: entitlement.expiresAt,
        revokedAt: entitlement.revokedAt,
      })
      .from(entitlement)
      .where(eq(entitlement.organizationId, organizationId));
    viaOrg.push(...rows);
  }

  return [...direct, ...viaOrg];
}

export async function hasProAccess(userId: string): Promise<boolean> {
  const states = await proEntitlementsFor(userId);
  return states.some((state) => isActive(state));
}
