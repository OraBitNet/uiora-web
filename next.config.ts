import type { NextConfig } from "next";
import { REGISTRY_URL } from "./lib/config";

/**
 * 组件改名时，在这里登记旧 slug → 新 slug。
 * 旧页面通过 301 永久重定向到新页面，保留外部链接与搜索权重。
 * 注意不要使用 `permanent: true`：Next.js 会返回 308，而站点的兼容约定是 301。
 */
const RENAMED_COMPONENTS: Record<string, string> = {
  // "old-name": "new-name",
};

/** 迁移指南已收敛为 /docs/ai 里的 Skill，旧地址保留永久跳转。 */
const RETIRED_PAGES: Record<string, string> = {
  "/docs/migrate-from-shadcn": "/docs/ai#migration-skill",
};

const SECURITY_HEADERS = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
];

/** registry 的未知路径会回退到 HTML，因此只代理 JSON 并保留退役的 pro 路径为 404。 */
const REGISTRY_REWRITE_SOURCE = "/r/:path((?!pro(?:/|$))[A-Za-z0-9._/-]+\\.json)";

/** Vercel 使用平台原生 Next 产物，Docker 才需要可独立运行的 standalone。 */
const isVercel = process.env.VERCEL === "1";

const nextConfig: NextConfig = {
  ...(isVercel ? {} : { output: "standalone" }),
  // 本机预览可能以 127.0.0.1 打开；Next 16 默认只放行启动时使用的 localhost。
  allowedDevOrigins: ["127.0.0.1"],
  // MCP 在运行时读取分册和迁移脚本，静态 Skill 包在构建时生成。
  outputFileTracingIncludes: {
    "/api/mcp": ["./content/skills/**/*"],
  },
  // 本地预览时隐藏左下角悬浮的开发指示器，避免它看起来像页面阴影。
  devIndicators: false,
  async redirects() {
    return [
      ...Object.entries(RENAMED_COMPONENTS).map(([from, to]) => ({
        source: `/components/${from}`,
        destination: `/components/${to}`,
        statusCode: 301 as const,
      })),
      ...Object.entries(RETIRED_PAGES).map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301 as const,
      })),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      // 精确与动态路由先匹配，因此两个 Skill 包不会被转发到 registry。
      fallback: [
        {
          source: REGISTRY_REWRITE_SOURCE,
          destination: `${REGISTRY_URL}/r/:path`,
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
    ];
  },
};

export default nextConfig;
