import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { deliveryLog, event, searchQuery } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "观测",
  description: "事件、未命中搜索与发放异常。",
  alternates: { canonical: "/admin/ops" },
};

export default async function AdminOpsPage() {
  const db = getDb();
  const [events, misses, deliveries] = await Promise.all([
    db.select().from(event).orderBy(desc(event.createdAt)).limit(50),
    db
      .select()
      .from(searchQuery)
      .where(eq(searchQuery.hitCount, 0))
      .orderBy(desc(searchQuery.createdAt))
      .limit(50),
    db.select().from(deliveryLog).orderBy(desc(deliveryLog.createdAt)).limit(200),
  ]);

  const byToken = new Map<string, Set<string>>();
  for (const row of deliveries) {
    if (!row.tokenId) continue;
    const ips = byToken.get(row.tokenId) ?? new Set<string>();
    if (row.ipHash) ips.add(row.ipHash);
    byToken.set(row.tokenId, ips);
  }
  const suspicious = [...byToken.entries()].filter(([, ips]) => ips.size > 1);

  return (
    <>
      <div className="s-page-head">
        <h1 className="s-h1">观测</h1>
        <p className="s-lede">事件分布、未命中搜索与令牌异常。</p>
      </div>

      <section className="s-section">
        <h2 className="s-h3">未命中搜索</h2>
        {misses.length === 0 ? (
          <p className="s-body">当前没有未命中记录。</p>
        ) : (
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">查询</th>
                  <th scope="col">来源</th>
                  <th scope="col">时间</th>
                </tr>
              </thead>
              <tbody>
                {misses.map((row) => (
                  <tr key={row.id}>
                    <td>{row.query}</td>
                    <td>{row.source}</td>
                    <td>{row.createdAt.toLocaleString("zh-CN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="s-section">
        <h2 className="s-h3">发放异常</h2>
        {suspicious.length === 0 ? (
          <p className="s-body">最近 200 次发放没有发现同一令牌多 IP 的情况。</p>
        ) : (
          <p className="s-body">
            检测到 {suspicious.length} 个令牌在短时间内出现多个 IP，请到审计页核对。
          </p>
        )}
      </section>

      <section className="s-section">
        <h2 className="s-h3">最近事件</h2>
        {events.length === 0 ? (
          <p className="s-body">还没有事件记录。</p>
        ) : (
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">类型</th>
                  <th scope="col">条目</th>
                  <th scope="col">时间</th>
                </tr>
              </thead>
              <tbody>
                {events.map((row) => (
                  <tr key={row.id}>
                    <td>{row.type}</td>
                    <td>{row.itemName ?? "—"}</td>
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
