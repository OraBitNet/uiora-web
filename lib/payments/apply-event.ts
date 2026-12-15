/**
 * 支付事件落库
 * ---------------------------------------------------------------------------
 * Stripe、Merchant of Record 或测试用 HMAC webhook 都先归一化成 PaymentEvent，
 * 再由这里统一处理 order / payment / entitlement / refund。这样 13.2–13.4 的
 * 幂等、买断永不过期与退款撤销逻辑只有一份实现。
 */
import { and, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { apiToken, entitlement, order, payment, refund, webhookEvent } from "@/lib/db/schema";

export interface PaymentEvent {
  eventId: string;
  type: "payment.succeeded" | "refund.succeeded";
  provider: string;
  /** 退款事件允许从已有 payment 反查用户，因此不是必填。 */
  userId?: string;
  providerOrderId?: string;
  providerPaymentId?: string;
  providerRefundId?: string;
  amountCents: number;
  currency?: string;
  seatLimit?: number;
}

export interface ApplyResult {
  duplicate: boolean;
}

export async function applyPaymentEvent(payload: PaymentEvent): Promise<ApplyResult> {
  const db = getDb();
  let duplicate = false;

  // 事件记录与业务写入放在同一个事务：任一步失败都会回滚，后续重投仍能重试，
  // 不会出现「webhook_event 已存在但订单没写进去」的半完成状态。
  await db.transaction(async (tx) => {
    const inserted = await tx
      .insert(webhookEvent)
      .values({
        provider: payload.provider,
        eventId: payload.eventId,
        payload,
      })
      .onConflictDoNothing()
      .returning({ id: webhookEvent.id });

    // 幂等：同一个 provider + eventId 只处理一次，重复投递直接返回成功。
    if (inserted.length === 0) {
      duplicate = true;
      return;
    }

    if (payload.type === "payment.succeeded") {
      if (!payload.userId || !payload.providerOrderId) {
        throw new Error("payment.succeeded 缺少 userId 或 providerOrderId");
      }

      const orderRows = await tx
        .insert(order)
        .values({
          userId: payload.userId,
          provider: payload.provider,
          providerOrderId: payload.providerOrderId,
          amountCents: payload.amountCents,
          currency: payload.currency ?? "usd",
          seatLimit: payload.seatLimit ?? 1,
          status: "paid",
        })
        .onConflictDoNothing()
        .returning({ id: order.id });
      const existingOrder =
        orderRows[0] ??
        (
          await tx
            .select({ id: order.id })
            .from(order)
            .where(
              and(
                eq(order.provider, payload.provider),
                eq(order.providerOrderId, payload.providerOrderId),
              ),
            )
            .limit(1)
        )[0];
      if (!existingOrder) throw new Error("无法创建或找到订单");

      if (payload.providerPaymentId) {
        await tx
          .insert(payment)
          .values({
            orderId: existingOrder.id,
            providerPaymentId: payload.providerPaymentId,
            amountCents: payload.amountCents,
            status: "succeeded",
            paidAt: new Date(),
          })
          .onConflictDoNothing();
      }

      // 同一订单的重复回调可能带新的 eventId；避免重复发权益。
      const existingEntitlement = await tx
        .select({ id: entitlement.id })
        .from(entitlement)
        .where(
          and(
            eq(entitlement.orderId, existingOrder.id),
            eq(entitlement.userId, payload.userId),
          ),
        )
        .limit(1);
      if (existingEntitlement.length === 0) {
        await tx.insert(entitlement).values({
          userId: payload.userId,
          scope: "pro",
          source: payload.provider,
          orderId: existingOrder.id,
          // 一次性买断：expires_at 为空。
          expiresAt: null,
        });
      }
      return;
    }

    // 退款：优先从 payment 反查订单与用户，兼容 Stripe 只给 payment_intent 的事件。
    const paymentRows = payload.providerPaymentId
      ? await tx
          .select({ id: payment.id, orderId: payment.orderId })
          .from(payment)
          .where(eq(payment.providerPaymentId, payload.providerPaymentId))
          .limit(1)
      : [];
    const paymentRow = paymentRows[0];

    let targetOrderId = paymentRow?.orderId ?? null;
    let userId = payload.userId ?? null;

    if (targetOrderId) {
      const orderRows = await tx
        .select({ userId: order.userId })
        .from(order)
        .where(eq(order.id, targetOrderId))
        .limit(1);
      userId ??= orderRows[0]?.userId ?? null;
      await tx.update(order).set({ status: "refunded" }).where(eq(order.id, targetOrderId));
    } else if (payload.providerOrderId) {
      const orderRows = await tx
        .select({ id: order.id, userId: order.userId })
        .from(order)
        .where(
          and(
            eq(order.provider, payload.provider),
            eq(order.providerOrderId, payload.providerOrderId),
          ),
        )
        .limit(1);
      targetOrderId = orderRows[0]?.id ?? null;
      userId ??= orderRows[0]?.userId ?? null;
      if (targetOrderId) {
        await tx.update(order).set({ status: "refunded" }).where(eq(order.id, targetOrderId));
      }
    }

    if (userId) {
      // 只撤销该订单的权益；找不到订单时退回撤销该用户的全部 Pro 权益。
      const whereEntitlement = targetOrderId
        ? and(eq(entitlement.orderId, targetOrderId), eq(entitlement.userId, userId))
        : eq(entitlement.userId, userId);
      await tx
        .update(entitlement)
        .set({ revokedAt: new Date() })
        .where(whereEntitlement);
      await tx
        .update(apiToken)
        .set({ revokedAt: new Date() })
        .where(eq(apiToken.userId, userId));
    }

    if (paymentRow && payload.providerRefundId) {
      await tx.insert(refund).values({
        paymentId: paymentRow.id,
        providerRefundId: payload.providerRefundId,
        amountCents: payload.amountCents,
        reason: "provider refund",
      });
    }

    await tx
      .update(webhookEvent)
      .set({ processedAt: new Date() })
      .where(
        and(
          eq(webhookEvent.provider, payload.provider),
          eq(webhookEvent.eventId, payload.eventId),
        ),
      );
  });

  return { duplicate };
}
