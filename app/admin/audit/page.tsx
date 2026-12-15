import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { adminAudit, user } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "审计",
  description: "管理端操作流水，只追加不修改。",
  alternates: { canonical: "/admin/audit" },
};

function summarizeDiff(diff: unknown) {
  if (diff === null || diff === undefined) return "—";
  const text = JSON.stringify(diff);
  return text.length > 160 ? `${text.slice(0, 157)}...` : text;
}

export default async function AdminAuditPage() {
  const db = getDb();
  const rows = await db
    .select({
      id: adminAudit.id,
      action: adminAudit.action,
      target: adminAudit.target,
      diff: adminAudit.diff,
      ipHash: adminAudit.ipHash,
      createdAt: adminAudit.createdAt,
      actorEmail: user.email,
    })
    .from(adminAudit)
    .leftJoin(user, eq(adminAudit.actorId, user.id))
    .orderBy(desc(adminAudit.createdAt))
    .limit(200);

  return (
    <>
      <div className="s-page-head">
        <h1 className="s-h1">审计</h1>
        <p className="s-lede">
          最近 200 条管理操作。记录只追加，发放与撤销都会留下操作者、目标与差异。
        </p>
      </div>

      <section className="s-section">
        {rows.length === 0 ? (
          <p className="s-body">还没有管理操作记录。</p>
        ) : (
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">时间</th>
                  <th scope="col">操作者</th>
                  <th scope="col">动作</th>
                  <th scope="col">目标</th>
                  <th scope="col">差异</th>
                  <th scope="col">IP 哈希</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>{row.createdAt.toLocaleString("zh-CN")}</td>
                    <td>{row.actorEmail ?? "已删除用户"}</td>
                    <td>{row.action}</td>
                    <td>{row.target}</td>
                    <td>{summarizeDiff(row.diff)}</td>
                    <td>{row.ipHash ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}