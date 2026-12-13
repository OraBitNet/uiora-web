import { consumeToken } from "@/lib/rate-limit";
import { isInstalled } from "@/lib/config";

/**
 * 安装接口守卫：完成安装后整组接口关闭；未完成时按 IP 限流，
 * 避免公网上的自动化探测反复触发数据库连接。
 */
export function setupGuard(request: Request): Response | null {
  if (isInstalled()) {
    return Response.json({ error: "站点已完成安装，安装入口已关闭。" }, { status: 409 });
  }

  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || "local";
  const limit = consumeToken(`setup:${ip}`, 20, 60_000);
  if (!limit.allowed) {
    return Response.json(
      { error: "尝试过于频繁，请一分钟后再试。" },
      { status: 429, headers: { "retry-after": String(limit.retryAfterSeconds) } },
    );
  }
  return null;
}

export function fail(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export function messageOf(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
