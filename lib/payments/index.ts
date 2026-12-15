/**
 * 支付服务商适配
 * ---------------------------------------------------------------------------
 * 站点不绑定具体支付 SDK：默认支持 Stripe Checkout，也可以配置一个通用的
 * Merchant of Record 托管结账地址。所有金额、币种、席位都来自环境变量，避免
 * 把价格写死在页面或数据库迁移里。
 *
 *   PAYMENT_PROVIDER=stripe
 *   STRIPE_SECRET_KEY=sk_live_...
 *   STRIPE_PRICE_ID=price_...            # 可选；不填则使用 PAYMENT_PRICE_CENTS
 *   STRIPE_WEBHOOK_SECRET=whsec_...
 *
 *   PAYMENT_PROVIDER=merchant_of_record
 *   PAYMENT_CHECKOUT_URL=https://checkout.example.com/uiora
 *   PAYMENT_WEBHOOK_SECRET=...           # 由 MoR 侧转发统一事件时使用
 */

import { siteUrl } from "@/lib/config";

export type PaymentProvider = "stripe" | "merchant_of_record";

export class PaymentConfigError extends Error {}

export interface CheckoutInput {
  userId: string;
  email: string;
  name?: string | null;
}

export interface CheckoutSession {
  provider: PaymentProvider;
  url: string;
  /** Stripe Checkout Session id；MoR 托管页没有统一 id，返回 null。 */
  id: string | null;
}

const STRIPE_CHECKOUT_URL = "https://api.stripe.com/v1/checkout/sessions";

/** 未配置支付服务商时返回 null，账户页不显示购买入口。 */
export function paymentProvider(): PaymentProvider | null {
  const value = process.env.PAYMENT_PROVIDER?.trim().toLowerCase();
  if (!value) {
    // 只配置密钥时也能直接工作，减少部署遗漏一个环境变量的概率。
    if (process.env.STRIPE_SECRET_KEY?.trim()) return "stripe";
    if (process.env.PAYMENT_CHECKOUT_URL?.trim()) return "merchant_of_record";
    return null;
  }
  if (value === "stripe") return "stripe";
  if (["merchant_of_record", "merchant-of-record", "mor", "paddle", "lemonsqueezy", "polar"].includes(value)) {
    return "merchant_of_record";
  }
  return null;
}

export function priceLabel(): string {
  return process.env.PAYMENT_PRICE_LABEL?.trim() || "一次性买断，永久可用";
}

function seatLimit(): number {
  const value = Number(process.env.PAYMENT_SEAT_LIMIT ?? 1);
  return Number.isInteger(value) && value > 0 ? value : 1;
}

function priceCents(): number {
  const value = Number(process.env.PAYMENT_PRICE_CENTS ?? 19900);
  if (!Number.isInteger(value) || value <= 0) {
    throw new PaymentConfigError("PAYMENT_PRICE_CENTS 必须是正整数（单位为分）。");
  }
  return value;
}

function currency(): string {
  return (process.env.PAYMENT_CURRENCY?.trim() || "usd").toLowerCase();
}

function checkoutUrls() {
  const site = siteUrl();
  return {
    success: `${site}/account?checkout=success`,
    cancel: `${site}/account?checkout=cancelled`,
  };
}

async function createStripeCheckout(input: CheckoutInput): Promise<CheckoutSession> {
  const secret = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secret) throw new PaymentConfigError("STRIPE_SECRET_KEY 未配置。");

  const urls = checkoutUrls();
  const body = new URLSearchParams();
  const priceId = process.env.STRIPE_PRICE_ID?.trim();
  body.set("mode", "payment");
  body.set("success_url", urls.success);
  body.set("cancel_url", urls.cancel);
  body.set("client_reference_id", input.userId);
  body.set("customer_email", input.email);
  body.set("metadata[user_id]", input.userId);
  body.set("metadata[seat_limit]", String(seatLimit()));

  if (priceId) {
    body.set("line_items[0][price]", priceId);
  } else {
    body.set("line_items[0][price_data][currency]", currency());
    body.set(
      "line_items[0][price_data][product_data][name]",
      process.env.PAYMENT_PRODUCT_NAME?.trim() || "uiora Pro",
    );
    body.set("line_items[0][price_data][unit_amount]", String(priceCents()));
  }
  body.set("line_items[0][quantity]", "1");

  const response = await fetch(STRIPE_CHECKOUT_URL, {
    method: "POST",
    headers: {
      authorization: `Bearer ${secret}`,
      "content-type": "application/x-www-form-urlencoded",
    },
    body,
    signal: AbortSignal.timeout(20_000),
  });
  const payload = (await response.json().catch(() => null)) as {
    id?: string;
    url?: string;
    error?: { message?: string };
  } | null;

  if (!response.ok || !payload?.url) {
    throw new Error(payload?.error?.message ?? `Stripe Checkout 返回 HTTP ${response.status}`);
  }

  return { provider: "stripe", url: payload.url, id: payload.id ?? null };
}

function createMerchantOfRecordCheckout(input: CheckoutInput): CheckoutSession {
  const base = process.env.PAYMENT_CHECKOUT_URL?.trim();
  if (!base) throw new PaymentConfigError("PAYMENT_CHECKOUT_URL 未配置。");

  let url: URL;
  try {
    url = new URL(base);
  } catch {
    throw new PaymentConfigError("PAYMENT_CHECKOUT_URL 不是合法的 URL。");
  }
  const urls = checkoutUrls();
  url.searchParams.set("user_id", input.userId);
  url.searchParams.set("email", input.email);
  url.searchParams.set("plan", "pro");
  url.searchParams.set("seat_limit", String(seatLimit()));
  url.searchParams.set("success_url", urls.success);
  url.searchParams.set("cancel_url", urls.cancel);
  return { provider: "merchant_of_record", url: url.toString(), id: null };
}

export async function createCheckoutSession(input: CheckoutInput): Promise<CheckoutSession> {
  const provider = paymentProvider();
  if (!provider) throw new PaymentConfigError("PAYMENT_PROVIDER 未配置。");
  return provider === "stripe"
    ? createStripeCheckout(input)
    : createMerchantOfRecordCheckout(input);
}
