/**
 * 账单聚合
 * ---------------------------------------------------------------------------
 * 订单、支付与退款分开查询后在内存中按订单聚合，避免多次 join 造成重复行。
 * 金额展示统一走 formatMoney，保证页面与收据的格式一致。
 */
import type { InferSelectModel } from "drizzle-orm";
import { desc, eq, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { order, payment, refund } from "@/lib/db/schema";

type OrderRow = InferSelectModel<typeof order>;
type PaymentRow = InferSelectModel<typeof payment>;
type RefundRow = InferSelectModel<typeof refund>;

export type BillingOrder = OrderRow & {
  payments: PaymentRow[];
  refunds: RefundRow[];
  refundedAmountCents: number;
};

export function formatMoney(amountCents: number, currency: string): string {
  const code = currency.toUpperCase();
  try {
    return new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: code,
      maximumFractionDigits: 2,
    }).format(amountCents / 100);
  } catch {
    return `${(amountCents / 100).toFixed(2)} ${code}`;
  }
}

export const ORDER_STATUS_LABEL: Record<string, string> = {
  paid: "已支付",
  pending: "待支付",
  refunded: "已退款",
  cancelled: "已取消",
};

export const PAYMENT_STATUS_LABEL: Record<string, string> = {
  succeeded: "成功",
  pending: "处理中",
  failed: "失败",
  refunded: "已退款",
};

export function providerLabel(provider: string): string {
  if (provider === "stripe") return "Stripe";
  if (provider === "merchant_of_record") return "Merchant of Record";
  return provider;
}

export async function billingOrdersFor(userId: string): Promise<BillingOrder[]> {
  const db = getDb();
  const orders = await db
    .select()
    .from(order)
    .where(eq(order.userId, userId))
    .orderBy(desc(order.createdAt));

  if (orders.length === 0) return [];

  const payments = await db
    .select()
    .from(payment)
    .where(inArray(payment.orderId, orders.map((row) => row.id)))
    .orderBy(desc(payment.createdAt));

  const refunds =
    payments.length > 0
      ? await db
          .select()
          .from(refund)
          .where(inArray(refund.paymentId, payments.map((row) => row.id)))
          .orderBy(desc(refund.createdAt))
      : [];

  return orders.map((row) => {
    const orderPayments = payments.filter((item) => item.orderId === row.id);
    const paymentIds = new Set(orderPayments.map((item) => item.id));
    const orderRefunds = refunds.filter((item) => paymentIds.has(item.paymentId));
    return {
      ...row,
      payments: orderPayments,
      refunds: orderRefunds,
      refundedAmountCents: orderRefunds.reduce((total, item) => total + item.amountCents, 0),
    };
  });
}

export async function billingOrderForUser(
  userId: string,
  orderId: string,
): Promise<BillingOrder | null> {
  const orders = await billingOrdersFor(userId);
  return orders.find((row) => row.id === orderId) ?? null;
}
