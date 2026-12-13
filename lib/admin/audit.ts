import { getDb } from "@/lib/db";
import { adminAudit } from "@/lib/db/schema";

export interface AuditInput {
  /** CI 等系统操作没有用户主体，写 null。 */
  actorId: string | null;
  action: string;
  target: string;
  diff?: unknown;
  ipHash?: string | null;
}

/** 管理端审计只追加，不提供更新与删除入口。 */
export async function recordAdminAudit(input: AuditInput) {
  const db = getDb();
  await db.insert(adminAudit).values({
    actorId: input.actorId,
    action: input.action,
    target: input.target,
    diff: input.diff ?? null,
    ipHash: input.ipHash ?? null,
  });
}