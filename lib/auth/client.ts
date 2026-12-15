import { createAuthClient } from "better-auth/react";
import { twoFactorClient } from "better-auth/client/plugins";

/**
 * 浏览器里始终使用当前访问来源：同一份部署既可以用 IP:端口访问，
 * 也可以走域名反代，不依赖构建期写入的 NEXT_PUBLIC_SITE_URL。
 */
export const authClient = createAuthClient({
  baseURL: typeof window === "undefined" ? undefined : window.location.origin,
  plugins: [twoFactorClient()],
});
