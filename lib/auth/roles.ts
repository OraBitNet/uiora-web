/**
 * 静态角色与能力矩阵
 * ---------------------------------------------------------------------------
 * 只有三种内部角色，且变动频率极低，因此不建 roles / permissions 表。
 * 能力判断是纯函数，可在 CI 中直接测试，也便于用 grep 审计。
 */

export type Role = "owner" | "admin" | "support";

export type Capability =
  | "publish"
  | "rollback"
  | "grant"
  | "revoke"
  | "read_ops"
  | "manage_role"
  | "manage_team";

const CAPABILITIES: Record<Role, readonly Capability[]> = {
  owner: ["publish", "rollback", "grant", "revoke", "read_ops", "manage_role", "manage_team"],
  admin: ["publish", "rollback", "read_ops", "manage_team"],
  support: ["grant", "revoke", "read_ops"],
};

export function can(role: Role, action: Capability): boolean {
  return CAPABILITIES[role].includes(action);
}

export const ROLES: readonly Role[] = ["owner", "admin", "support"];
