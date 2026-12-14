import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isInstalled } from "@/lib/config";

/**
 * 安装门槛
 * ---------------------------------------------------------------------------
 * 未完成安装时，把页面访问统一引导到 /setup；接口、静态资源与分发路径放行，
 * 避免影响 MCP、OAuth 元数据与 shadcn 安装。安装完成后整层直通。
 */
const ALLOWED = [
  "/setup",
  "/api",
  "/oauth",
  "/.well-known",
  "/r",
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

export function proxy(request: NextRequest) {
  if (isInstalled()) return NextResponse.next();

  const { pathname } = request.nextUrl;
  const allowed = ALLOWED.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  if (allowed) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/setup";
  url.search = "";
  return NextResponse.redirect(url, 307);
}

export const config = {
  // 跳过静态产物与图片优化，避免无谓的磁盘读取。
  matcher: ["/((?!_next/static|_next/image).*)"],
};
