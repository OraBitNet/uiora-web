import type { NextConfig } from "next";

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

const nextConfig: NextConfig = {
  // Docker 部署只带运行时需要的文件，镜像体积与启动时间都由 standalone 决定。
  output: "standalone",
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
};

export default nextConfig;
