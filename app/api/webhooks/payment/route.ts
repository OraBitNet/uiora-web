import { createHmac, timingSafeEqual } from "node:crypto";
import { paymentProvider } from "@/lib/payments";
import { applyPaymentEvent, type PaymentEvent } from "@/lib/payments/apply-event";
import {
  mapStripeEvent,
  parseStripeEvent,
  StripeWebhookError,
  verifyStripeSignature,
} from "@/lib/payments/stripe";

export const dynamic = "force-dynamic";

function verifyHmac(raw: string, signature: string | null, secret: string) {
  if (!signature) return false;
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const left = Buffer.from(expected);
  const right = Buffer.from(signature);
  return left.length === right.length && timingSafeEqual(left, right);
}

function isPaymentEvent(payload: unknown): payload is PaymentEvent {
  if (!payload || typeof payload !== "object") return false;
  const value = payload as Partial<PaymentEvent>;
  return (
    typeof value.eventId === "string" &&
    (value.type === "payment.succeeded" || value.type === "refund.succeeded") &&
    typeof value.provider === "string" &&
    typeof value.amountCents === "number"
  );
}

/** Stripe 原生 webhook：用 Stripe-Signature 校验后映射为内部事件。 */
async function handleStripe(request: Request, raw: string) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return Response.json({ error: "STRIPE_WEBHOOK_SECRET is not configured." }, { status: 503 });
  }
  const signature = request.headers.get("stripe-signature");
  if (!signature || !verifyStripeSignature(raw, signature, secret)) {
    return Response.json({ error: "Invalid Stripe signature." }, { status: 401 });
  }

  try {
    const event = parseStripeEvent(raw);
    const paymentEvent = mapStripeEvent(event);
    if (!paymentEvent) return Response.json({ ok: true, ignored: true });
    const result = await applyPaymentEvent(paymentEvent);
    return Response.json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof StripeWebhookError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    throw error;
  }
}

export async function POST(request: Request) {
  const raw = await request.text();
  const stripeSignature = request.headers.get("stripe-signature");

  // 配了 Stripe 且请求来自 Stripe 时走原生签名校验；其余保持通用 HMAC 协议。
  if (stripeSignature && paymentProvider() === "stripe") {
    return handleStripe(request, raw);
  }

  const secret = process.env.PAYMENT_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json({ error: "PAYMENT_WEBHOOK_SECRET is not configured." }, { status: 503 });
  }
  if (!verifyHmac(raw, request.headers.get("x-webhook-signature"), secret)) {
    return Response.json({ error: "Invalid signature." }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!isPaymentEvent(payload)) {
    return Response.json({ error: "Invalid payment event payload." }, { status: 400 });
  }

  const result = await applyPaymentEvent(payload);
  return Response.json({ ok: true, ...result });
}
