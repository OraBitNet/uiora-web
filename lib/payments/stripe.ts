/**
 * Stripe webhook 适配
 * ---------------------------------------------------------------------------
 * 不引入 Stripe SDK：直接用 REST 事件结构与 HMAC-SHA256 校验签名，把 Stripe
 * 的 checkout / refund 事件翻译成内部 PaymentEvent，再交给 applyPaymentEvent。
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import type { PaymentEvent } from "./apply-event";

const TOLERANCE_SECONDS = 5 * 60;

interface StripeEvent {
  id: string;
  type: string;
  data: { object: Record<string, unknown> };
}

function objectId(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "id" in value) {
    const id = (value as { id?: unknown }).id;
    return typeof id === "string" ? id : undefined;
  }
  return undefined;
}

function amount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export class StripeWebhookError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

/** Stripe-Signature: t=timestamp,v1=signature,... */
export function verifyStripeSignature(raw: string, header: string, secret: string): boolean {
  const parts = new Map<string, string[]>();
  for (const item of header.split(",")) {
    const [key, value] = item.trim().split("=", 2);
    if (!key || !value) continue;
    parts.set(key, [...(parts.get(key) ?? []), value]);
  }

  const timestamp = Number(parts.get("t")?.[0]);
  if (!Number.isFinite(timestamp)) return false;
  if (Math.abs(Date.now() / 1000 - timestamp) > TOLERANCE_SECONDS) return false;

  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.${raw}`)
    .digest("hex");
  const left = Buffer.from(expected);
  for (const signature of parts.get("v1") ?? []) {
    const right = Buffer.from(signature);
    if (left.length === right.length && timingSafeEqual(left, right)) return true;
  }
  return false;
}

/** 把 Stripe 事件转换为内部 PaymentEvent；非支付事件返回 null。 */
export function mapStripeEvent(event: StripeEvent): PaymentEvent | null {
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    if (session.payment_status !== "paid") return null;
    const metadata = (session.metadata ?? {}) as Record<string, string | undefined>;
    const userId = session.client_reference_id ?? metadata.user_id;
    if (typeof userId !== "string" || !userId) return null;
    return {
      eventId: event.id,
      type: "payment.succeeded",
      provider: "stripe",
      userId,
      providerOrderId: String(session.id ?? ""),
      providerPaymentId: objectId(session.payment_intent),
      amountCents: amount(session.amount_total),
      currency: typeof session.currency === "string" ? session.currency : undefined,
      seatLimit: Number(metadata.seat_limit ?? 1) || 1,
    };
  }

  if (event.type === "refund.created") {
    const refund = event.data.object;
    return {
      eventId: event.id,
      type: "refund.succeeded",
      provider: "stripe",
      providerPaymentId: objectId(refund.payment_intent),
      providerRefundId: objectId(refund.id),
      amountCents: amount(refund.amount),
      currency: typeof refund.currency === "string" ? refund.currency : undefined,
    };
  }

  if (event.type === "charge.refunded") {
    const charge = event.data.object;
    const refunds = charge.refunds as { data?: Array<{ id?: string }> } | undefined;
    return {
      eventId: event.id,
      type: "refund.succeeded",
      provider: "stripe",
      providerPaymentId: objectId(charge.payment_intent),
      providerRefundId: refunds?.data?.[0]?.id,
      amountCents: amount(charge.amount_refunded),
      currency: typeof charge.currency === "string" ? charge.currency : undefined,
    };
  }

  return null;
}

export function parseStripeEvent(raw: string): StripeEvent {
  const parsed = JSON.parse(raw) as Partial<StripeEvent>;
  if (!parsed.id || !parsed.type || !parsed.data?.object) {
    throw new StripeWebhookError("Stripe 事件缺少 id / type / data.object。", 400);
  }
  return parsed as StripeEvent;
}
