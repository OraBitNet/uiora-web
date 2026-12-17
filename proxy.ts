import { getSessionCookie } from "better-auth/cookies";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isInstalled } from "@/lib/config";

/**
 * 入口门槛
 * ---------------------------------------------------------------------------
 * 1. 未完成安装时，把页面访问统一引导到 /setup；接口、静态资源与分发路径放行。
 * 2. 安装完成后，/admin 与 /account 只做轻量会话门槛：没有会话 cookie 就回登录页。
 *    真正的角色、席位与 entitlement 校验仍在各 layout / route handler 内完成。
 */
const ALLOWED = [
  "/setup",
  "/api",
  "/oauth",
  "/.well-known",
  "/r",
  "/presets",
  "/skills",
  "/_next",
  "/favicon.ico",
  "/icon.svg",
  "/manifest.webmanifest",
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/llms-full.txt",
  "/llms-small.txt",
  "/feed.xml",
];

const PROTECTED_PREFIXES = ["/admin", "/account"];

function matches(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isInstalled()) {
    const allowed = ALLOWED.some((prefix) => matches(pathname, prefix));
    if (allowed) return NextResponse.next();

    const url = request.nextUrl.clone();
    url.pathname = "/setup";
    url.search = "";
    return NextResponse.redirect(url, 307);
  }

  if (PROTECTED_PREFIXES.some((prefix) => matches(pathname, prefix)) && !getSessionCookie(request)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("redirect", `${pathname}${request.nextUrl.search}`);
    return NextResponse.redirect(url, 307);
  }

  return NextResponse.next();
}

export const config = {
  // 跳过静态产物与图片优化，避免无谓的磁盘读取。
  matcher: ["/((?!_next/static|_next/image).*)"],
};
