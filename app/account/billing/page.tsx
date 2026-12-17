import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AccountShell } from "@/components/site/account-shell";
import { billingOrdersFor, formatMoney, ORDER_STATUS_LABEL, providerLabel } from "@/lib/billing";
import { getAuth } from "@/lib/auth";
import { proEntitlementsFor } from "@/lib/entitlements/access";
import { isActive } from "@/lib/entitlements";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "账单与收据",
  description: "查看 uiora Pro 的订单、支付记录与收据。",
  alternates: { canonical: "/account/billing" },
};

function statusTone(status: string) {
  if (status === "paid") return "paid";
  if (status === "refunded") return "refunded";
  if (status === "pending") return "pending";
  return "neutral";
}

export default async function BillingPage() {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  const [orders, entitlements] = await Promise.all([
    billingOrdersFor(session.user.id),
    proEntitlementsFor(session.user.id),
  ]);
  const active = entitlements.some((state) => isActive(state));
  const paidOrders = orders.filter((row) => row.status === "paid");
  const totalPaid = paidOrders.reduce((total, row) => total + row.amountCents, 0);
  const currency = paidOrders[0]?.currency ?? "usd";

  return (
    <AccountShell>
      <div className="s-page-head">
        <h1 className="s-h1">账单与收据</h1>
        <p className="s-lede">
这里列出你的 Pro 订单与支付记录。一次性买断没有到期日；退款后授权与令牌会失效，
后续升级与 MCP 访问停止，已下载源码不受影响。
        </p>
      </div>

      <section className="s-section">
        <div className="s-metrics">
          <div className="s-metric">
            <p className="s-metric-label">当前套餐</p>
            <p className="s-metric-value">{active ? "Pro" : "免费"}</p>
          </div>
          <div className="s-metric">
            <p className="s-metric-label">累计支付</p>
            <p className="s-metric-value">{formatMoney(totalPaid, currency)}</p>
          </div>
          <div className="s-metric">
            <p className="s-metric-label">订单数</p>
            <p className="s-metric-value">{orders.length}</p>
          </div>
        </div>
      </section>

      <section className="s-section">
        <h2 className="s-h3">订单</h2>
        {orders.length === 0 ? (
          <p className="s-body">
            还没有订单。购买 Pro 后，订单与收据会显示在这里。
          </p>
        ) : (
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">订单</th>
                  <th scope="col">日期</th>
                  <th scope="col">金额</th>
                  <th scope="col">席位</th>
                  <th scope="col">状态</th>
                  <th scope="col">收据</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((row) => {
                  const status = statusTone(row.status);
                  return (
                    <tr key={row.id}>
                      <td>
                        <span className="s-billing-order-id" title={row.providerOrderId}>
                          {row.providerOrderId}
                        </span>
                        <span className="s-small">{providerLabel(row.provider)}</span>
                      </td>
                      <td>{row.createdAt.toLocaleDateString("zh-CN")}</td>
                      <td>
                        <span className="s-billing-amount">
                          {formatMoney(row.amountCents, row.currency)}
                        </span>
                        {row.refundedAmountCents > 0 ? (
                          <span className="s-small">
                            已退 {formatMoney(row.refundedAmountCents, row.currency)}
                          </span>
                        ) : null}
                      </td>
                      <td>{row.seatLimit}</td>
                      <td>
                        <span className="s-billing-status" data-status={status}>
                          {ORDER_STATUS_LABEL[row.status] ?? row.status}
                        </span>
                      </td>
                      <td>
                        {row.status === "paid" || row.status === "refunded" ? (
                          <Link
                            href={`/account/billing/${row.id}/receipt`}
                            className="s-billing-receipt"
                          >
                            查看收据
                          </Link>
                        ) : (
                          <span className="s-small">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {orders.length === 0 ? (
        <section className="s-section">
          <p className="s-small">
            需要购买？前往 <Link href="/account">套餐页</Link>。
          </p>
        </section>
      ) : null}
    </AccountShell>
  );
}
