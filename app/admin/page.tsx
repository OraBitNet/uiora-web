import type { Metadata } from "next";
import { count, desc, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import {
  deliveryLog,
  entitlement,
  item,
  publishJob,
  user,
} from "@/lib/db/schema";
import { registry } from "@/content/generated/registry";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "概览",
  description: "管理端概览：用户、授权、Pro 条目与发布任务。",
  alternates: { canonical: "/admin" },
};

export default async function AdminOverviewPage() {
  const db = getDb();
  const [users, activeEntitlements, proItems, jobs, deliveries] = await Promise.all([
    db.select({ value: count() }).from(user),
    db
      .select({ value: count() })
      .from(entitlement)
      .where(isNull(entitlement.revokedAt)),
    db.select({ value: count() }).from(item).where(eq(item.tier, "pro")),
    db.select().from(publishJob).orderBy(desc(publishJob.createdAt)).limit(10),
    db.select().from(deliveryLog).orderBy(desc(deliveryLog.createdAt)).limit(10),
  ]);

  return (
    <>
      <div className="s-page-head">
        <h1 className="s-h1">概览</h1>
        <p className="s-lede">发布队列、授权与发放情况。发布由 CI 完成，这里只读。</p>
      </div>

      <section className="s-section">
        <div className="s-metrics">
          <div className="s-metric">
            <p className="s-metric-label">注册用户</p>
            <p className="s-metric-value">{Number(users[0]?.value ?? 0)}</p>
          </div>
          <div className="s-metric">
            <p className="s-metric-label">有效授权</p>
            <p className="s-metric-value">{Number(activeEntitlements[0]?.value ?? 0)}</p>
          </div>
          <div className="s-metric">
            <p className="s-metric-label">Free / Pro 条目</p>
            <p className="s-metric-value">
              {registry.length} / {Number(proItems[0]?.value ?? 0)}
            </p>
          </div>
        </div>
      </section>

      <section className="s-section">
        <h2 className="s-h3">发布队列</h2>
        {jobs.length === 0 ? (
          <p className="s-body">还没有发布任务。`uiora-pro` 的 PR 合并后由 CI 写入。</p>
        ) : (
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">版本</th>
                  <th scope="col">状态</th>
                  <th scope="col">提交</th>
                  <th scope="col">创建时间</th>
                  <th scope="col">完成时间</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td>{job.version}</td>
                    <td>{job.status}</td>
                    <td>{job.gitSha?.slice(0, 8) ?? "—"}</td>
                    <td>{job.createdAt.toLocaleString("zh-CN")}</td>
                    <td>{job.finishedAt?.toLocaleString("zh-CN") ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="s-section">
        <h2 className="s-h3">最近发放</h2>
        {deliveries.length === 0 ? (
          <p className="s-body">还没有 Pro 发放记录。</p>
        ) : (
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">条目</th>
                  <th scope="col">版本</th>
                  <th scope="col">时间</th>
                </tr>
              </thead>
              <tbody>
                {deliveries.map((row) => (
                  <tr key={row.id}>
                    <td>{row.itemName}</td>
                    <td>{row.version}</td>
                    <td>{row.createdAt.toLocaleString("zh-CN")}</td>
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
