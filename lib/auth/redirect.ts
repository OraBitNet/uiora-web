/**
 * 登录后的回跳目标只允许同源地址。
 * 登录表单与 OAuth 入口共享这段判断，避免 `redirect` 参数被用来做站外跳转。
 */
export function safeRedirectPath(raw: string | null | undefined, origin: string): string | null {
  if (!raw) return null;
  try {
    const base = new URL(origin);
    const target = new URL(raw, base);
    if (target.origin !== base.origin) return null;
    if (target.pathname === "/login") return null;
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return null;
  }
}

/** 判断目标是否落在管理端，登录页据此切换成管理员登录文案。 */
export function isAdminPath(path: string | null): boolean {
  return path === "/admin" || Boolean(path?.startsWith("/admin/"));
}
