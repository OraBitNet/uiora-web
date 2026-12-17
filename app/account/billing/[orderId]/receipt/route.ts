import { headers } from "next/headers";
import { getAuth } from "@/lib/auth";
import {
  billingOrderForUser,
  formatMoney,
  ORDER_STATUS_LABEL,
  providerLabel,
} from "@/lib/billing";

export const dynamic = "force-dynamic";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatDate(value: Date | null): string {
  return value ? value.toLocaleString("zh-CN") : "—";
}

/**
 * 单张收据
 * ---------------------------------------------------------------------------
 * 只根据当前登录用户查询订单，避免通过 orderId 越权读取别人的收据。
 * 返回可打印的 HTML；?download=1 时作为附件下载，可再打印为 PDF。
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ orderId: string }> },
) {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) return new Response("请先登录。", { status: 401 });

  const { orderId } = await params;
  const order = await billingOrderForUser(session.user.id, orderId);
  if (!order) return new Response("收据不存在。", { status: 404 });

  const latestPayment = order.payments[0];
  const statusLabel = ORDER_STATUS_LABEL[order.status] ?? order.status;
  const refundRows =
    order.refunds.length > 0
      ? order.refunds
          .map(
            (refund) =>
              `<tr><td>${escapeHtml(formatDate(refund.createdAt))}</td><td>${escapeHtml(
                formatMoney(refund.amountCents, order.currency),
              )}</td><td>${escapeHtml(refund.providerRefundId)}</td></tr>`,
          )
          .join("")
      : "";

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>uiora 收据 ${escapeHtml(order.id.slice(0, 8))}</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 40px 20px; background: #f6f6f5; color: #1f1f1d; font: 14px/1.6 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
    main { width: min(720px, 100%); margin: 0 auto; padding: 40px; border: 1px solid #deded9; border-radius: 16px; background: #fff; }
    h1 { margin: 0; font-size: 24px; letter-spacing: -.02em; }
    h2 { margin: 32px 0 12px; font-size: 14px; }
    p { margin: 4px 0; color: #5e5e59; }
    .head { display: flex; justify-content: space-between; gap: 24px; align-items: flex-start; }
    .brand { font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
    .muted { color: #787872; font-size: 12px; }
    .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 32px; }
    .box { padding: 16px; border: 1px solid #e8e8e3; border-radius: 10px; }
    .box strong { display: block; margin-bottom: 4px; font-size: 16px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px 0; border-bottom: 1px solid #ecece7; text-align: left; }
    th { color: #787872; font-weight: 500; font-size: 12px; }
    td:last-child, th:last-child { text-align: right; }
    .total { display: flex; justify-content: space-between; padding-top: 18px; font-size: 18px; font-weight: 600; }
    .footer { margin-top: 36px; padding-top: 16px; border-top: 1px solid #ecece7; color: #787872; font-size: 12px; }
    a { color: inherit; }
    @media print { body { padding: 0; background: #fff; } main { width: 100%; padding: 0; border: 0; } .no-print { display: none; } }
  </style>
</head>
<body>
  <main>
    <div class="head">
      <div>
        <div class="brand">uiora</div>
        <h1>收据</h1>
      </div>
      <div style="text-align:right">
        <p class="muted">收据编号</p>
        <p>${escapeHtml(order.id)}</p>
      </div>
    </div>

    <div class="meta">
      <div class="box">
        <p class="muted">客户</p>
        <strong>${escapeHtml(session.user.email)}</strong>
        <p class="muted">${escapeHtml(formatDate(order.createdAt))}</p>
      </div>
      <div class="box">
        <p class="muted">订单状态</p>
        <strong>${escapeHtml(statusLabel)}</strong>
        <p class="muted">${escapeHtml(providerLabel(order.provider))}</p>
      </div>
    </div>

    <h2>订单明细</h2>
    <table>
      <thead><tr><th>项目</th><th>数量</th><th>金额</th></tr></thead>
      <tbody>
        <tr>
          <td>uiora Pro · 一次性买断<br><span class="muted">席位上限 ${order.seatLimit}</span></td>
          <td>1</td>
          <td>${escapeHtml(formatMoney(order.amountCents, order.currency))}</td>
        </tr>
      </tbody>
    </table>
    <div class="total"><span>合计</span><span>${escapeHtml(formatMoney(order.amountCents, order.currency))}</span></div>

    ${
      refundRows
        ? `<h2>退款记录</h2><table><thead><tr><th>日期</th><th>金额</th><th>退款编号</th></tr></thead><tbody>${refundRows}</tbody></table>`
        : ""
    }

    <div class="footer">
      <p>订单号：${escapeHtml(order.providerOrderId)}</p>
      <p>支付时间：${escapeHtml(formatDate(latestPayment?.paidAt ?? null))}</p>
      <p>本收据由 uiora 自动生成。一次性买断不显示到期日；退款后授权与令牌会被撤销，后续升级与 MCP 访问停止，已下载源码不受影响。</p>
      <p class="no-print"><a href="?download=1">下载为 HTML</a> · <a href="/account/billing">返回账单</a></p>
    </div>
  </main>
</body>
</html>`;

  const download = new URL(request.url).searchParams.get("download") === "1";
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      ...(download
        ? { "content-disposition": `attachment; filename="uiora-receipt-${order.id.slice(0, 8)}.html"` }
        : {}),
    },
  });
}
