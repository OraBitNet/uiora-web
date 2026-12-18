import { readFile, stat } from "node:fs/promises";
import path from "node:path";

/**
 * 预编译预览产物
 * ---------------------------------------------------------------------------
 * 站点不持有组件源码，预览改为加载已发布的 ESM 包。这里把产物以同源路径暴露
 * 给浏览器，避免动态 import 跨域与 CSP 问题：
 *   - /preview/*      free 条目，本地读 ../uiaro/public/preview；
 *   - /preview/pro/*  Pro 条目，本地读 ../uiora-pro/dist/preview；
 *   - 容器或 CI 没有同级产物时分别回源到 free 与 Pro 预览站点。
 */
export const dynamic = "force-dynamic";

const REMOTE_FREE = (process.env.UIORA_REGISTRY_URL ?? "https://registry.orabit.net").replace(
  /\/+$/,
  "",
);
const REMOTE_PRO = (process.env.UIORA_PRO_PREVIEW_URL ?? "https://uiora-pro-preview.pages.dev").replace(
  /\/+$/,
  "",
);
const LOCAL_FREE =
  process.env.UIORA_PREVIEW_DIR ?? path.join(process.cwd(), "..", "uiaro", "public", "preview");
const LOCAL_PRO =
  process.env.UIORA_PRO_PREVIEW_DIR ??
  path.join(process.cwd(), "..", "uiora-pro", "dist", "preview");

const TYPES: Record<string, string> = {
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function contentType(file: string) {
  return TYPES[path.extname(file)] ?? "application/octet-stream";
}

/** 预览目录只有文件名、chunks/ 与顶层 index.json，任何越级路径直接拒绝。 */
function safe(relative: string) {
  if (!/^[A-Za-z0-9._/-]+$/.test(relative)) return false;
  return !relative.split("/").some((part) => part === ".." || part === "");
}

function respond(body: BodyInit, file: string, versioned: boolean) {
  return new Response(body, {
    headers: {
      "content-type": contentType(file),
      // chunks 带内容哈希；入口与 CSS 由 ?v= 固化版本后同样可以长期缓存。
      // 没有版本串的 index.json 仍每次校验，保证重新发布后能拿到新元数据。
      "cache-control":
        file.startsWith("chunks/") ||
        file.startsWith("assets/") ||
        file.startsWith("media/") ||
        versioned
        ? "public, max-age=31536000, immutable"
        : "no-cache",
    },
  });
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: parts } = await params;
  const isPro = parts[0] === "pro";
  const relative = (isPro ? parts.slice(1) : parts).join("/");
  // 预览文件保持固定文件名，用版本查询串击穿 CDN 的 immutable 缓存。
  const search = new URL(request.url).search;
  const versioned = new URL(request.url).searchParams.has("v");

  if (!relative || !safe(relative)) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const file = path.join(isPro ? LOCAL_PRO : LOCAL_FREE, relative);
    if ((await stat(file)).isFile()) {
      return respond(await readFile(file), relative, versioned);
    }
  } catch {
    // 本地没有构建产物时走回源，容器与 CI 都依赖这个分支。
  }

  try {
    const remote = isPro
      ? `${REMOTE_PRO}/${relative}${search}`
      : `${REMOTE_FREE}/preview/${relative}${search}`;
    const response = await fetch(remote, {
      headers: { accept: "*/*" },
      cache: "no-store",
    });
    if (response.ok) {
      return respond(await response.arrayBuffer(), relative, versioned);
    }
  } catch {
    // 回源失败与 404 同样处理，避免把上游错误暴露给浏览器。
  }

  return new Response("Not found", { status: 404 });
}
