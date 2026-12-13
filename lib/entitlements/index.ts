/**
 * 授权判定
 * ---------------------------------------------------------------------------
 * RBAC 管「能不能操作」，这里管「能不能拿到内容」。二者从第一天分开，
 * 退款、席位调整只影响 entitlement，不会污染内部角色。
 */

export interface EntitlementState {
  scope: string;
  expiresAt: Date | null;
  revokedAt: Date | null;
}

export function isActive(
  entitlement: EntitlementState,
  now: Date = new Date(),
): boolean {
  if (entitlement.scope !== "pro") return false;
  if (entitlement.revokedAt) return false;
  if (entitlement.expiresAt && entitlement.expiresAt.getTime() <= now.getTime()) {
    return false;
  }
  return true;
}

export function hasProAccess(
  entitlements: readonly EntitlementState[],
  now: Date = new Date(),
): boolean {
  return entitlements.some((entitlement) => isActive(entitlement, now));
}
