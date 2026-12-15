import { headers } from "next/headers";
import { getAuth } from "@/lib/auth";
import { createCheckoutSession, PaymentConfigError } from "@/lib/payments";

export const dynamic = "force-dynamic";

/**
 * 创建支付会话
 * ---------------------------------------------------------------------------
 * 账户页的「升级 Pro」按钮调用这里，服务端始终以当前登录用户为准，不接受
 * 客户端传入的 userId / 金额，避免篡改价格或替别人购买。
 */
export async function POST() {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) {
    return Response.json({ error: "请先登录。" }, { status: 401 });
  }

  try {
    const checkout = await createCheckoutSession({
      userId: session.user.id,
      email: session.user.email,
      name: session.user.name,
    });
    return Response.json(checkout);
  } catch (error) {
    if (error instanceof PaymentConfigError) {
      return Response.json({ error: error.message }, { status: 503 });
    }
    console.error("创建支付会话失败", error);
    return Response.json({ error: "无法创建支付会话，请稍后重试。" }, { status: 502 });
  }
}
