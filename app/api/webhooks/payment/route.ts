import { createHmac, timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { apiToken, entitlement, order, payment, refund, webhookEvent } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

interface WebhookPayload {
  eventId: string;
  type: "payment.succeeded" | "refund.succeeded";
  provider: string;
  userId: string;
  providerOrderId: string;
  providerPaymentId?: string;
  providerRefundId?: string;
  amountCents: number;
  currency?: string;
  seatLimit?: number;
}

function verifySignature(raw: string, signature: string | null, secret: string) {
  if (!signature) return false;
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const left = Buffer.from(expected);
  const right = Buffer.from(signature);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  const secret = process.env.PAYMENT_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json({ error: "PAYMENT_WEBHOOK_SECRET is not configured." }, { status: 503 });
  }

  const raw = await request.text();
  const signature = request.headers.get("x-webhook-signature");
  if (!verifySignature(raw, signature, secret)) {
    return Response.json({ error: "Invalid signature." }, { status: 401 });
  }

  let payload: WebhookPayload;
  try {
    payload = JSON.parse(raw) as WebhookPayload;
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const db = getDb();

  const inserted = await db
    .insert(webhookEvent)
    .values({
      provider: payload.provider,
      eventId: payload.eventId,
      payload,
    })
    .onConflictDoNothing()
    .returning({ id: webhookEvent.id });

  // 幂等：同一个 eventId 只处理一次，重复投递直接返回成功。
  if (inserted.length === 0) {
    return Response.json({ ok: true, duplicate: true });
  }

  await db.transaction(async (tx) => {
    const orderRows = await tx
      .insert(order)
      .values({
        userId: payload.userId,
        provider: payload.provider,
        providerOrderId: payload.providerOrderId,
        amountCents: payload.amountCents,
        currency: payload.currency ?? "usd",
        seatLimit: payload.seatLimit ?? 1,
        status: payload.type === "payment.succeeded" ? "paid" : "refunded",
      })
      .onConflictDoNothing()
      .returning({ id: order.id });

    const existingOrder = orderRows[0]
      ? orderRows[0]
      : (
          await tx
            .select({ id: order.id })
            .from(order)
            .where(eq(order.providerOrderId, payload.providerOrderId))
            .limit(1)
        )[0];

    if (!existingOrder) return;

    if (payload.type === "payment.succeeded") {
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
      await tx.insert(entitlement).values({
        userId: payload.userId,
        scope: "pro",
        source: payload.provider,
        orderId: existingOrder.id,
        expiresAt: null,
      });
      return;
    }

    await tx
      .update(entitlement)
      .set({ revokedAt: new Date() })
      .where(eq(entitlement.orderId, existingOrder.id));
    await tx
      .update(apiToken)
      .set({ revokedAt: new Date() })
      .where(eq(apiToken.userId, payload.userId));

    if (payload.providerPaymentId) {
      const paymentRows = await tx
        .select({ id: payment.id })
        .from(payment)
        .where(eq(payment.providerPaymentId, payload.providerPaymentId))
        .limit(1);
      if (paymentRows[0] && payload.providerRefundId) {
        await tx.insert(refund).values({
          paymentId: paymentRows[0].id,
          providerRefundId: payload.providerRefundId,
          amountCents: payload.amountCents,
          reason: "provider refund",
        });
      }
    }
  });

  await db
    .update(webhookEvent)
    .set({ processedAt: new Date() })
    .where(eq(webhookEvent.eventId, payload.eventId));

  return Response.json({ ok: true });
}
