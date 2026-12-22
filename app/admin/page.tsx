import type { Metadata } from "next";
import Link from "next/link";
import { count, desc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { adminAudit, organization, user } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "概览",
  description: "管理端概览：用户、团队与最近审计。",
  alternates: { canonical: "/admin" },
};

export default async function AdminOverviewPage() {
  const db = getDb();
  const [users, teams, audits] = await Promise.all([
    db.select({ value: count() }).from(user),
    db.select({ value: count() }).from(organization),
    db.select().from(adminAudit).orderBy(desc(adminAudit.createdAt)).limit(10),
  ]);

  return (
    <>
      <div className="s-page-head">
        <h1 className="s-h1">概览</h1>
        <p className="s-lede">用户、团队与最近的管理操作。审计只读，不提供修改入口。</p>
      </div>

      <section className="s-section">
        <div className="s-metrics">
          <div className="s-metric">
            <p className="s-metric-label">注册用户</p>
            <p className="s-metric-value">{Number(users[0]?.value ?? 0)}</p>
          </div>
          <div className="s-metric">
            <p className="s-metric-label">团队</p>
            <p className="s-metric-value">{Number(teams[0]?.value ?? 0)}</p>
          </div>
        </div>
      </section>

      <section className="s-section">
        <h2 className="s-h3">最近审计</h2>
        {audits.length === 0 ? (
          <p className="s-body">还没有管理操作记录。</p>
        ) : (
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">操作</th>
                  <th scope="col">目标</th>
                  <th scope="col">时间</th>
                </tr>
              </thead>
              <tbody>
                {audits.map((row) => (
                  <tr key={row.id}>
                    <td>{row.action}</td>
                    <td>{row.target}</td>
                    <td>{row.createdAt.toLocaleString("zh-CN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="s-small">
          <Link href="/admin/audit">查看完整审计</Link>
        </p>
      </section>
    </>
  );
}
