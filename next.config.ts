import type { NextConfig } from "next";

/**
 * 组件改名时，在这里登记旧 slug → 新 slug。
 * 旧页面通过 301 永久重定向到新页面，保留外部链接与搜索权重。
 * 注意不要使用 `permanent: true`：Next.js 会返回 308，而站点的兼容约定是 301。
 */
const RENAMED_COMPONENTS: Record<string, string> = {
  // "old-name": "new-name",
};

const nextConfig: NextConfig = {
  // Docker 部署只带运行时需要的文件，镜像体积与启动时间都由 standalone 决定。
  output: "standalone",
  // pg 含原生依赖，交给 Node 运行时加载，不参与 Turbopack 打包。
  serverExternalPackages: ["pg"],
  // 本地预览时隐藏左下角悬浮的开发指示器，避免它看起来像页面阴影。
  devIndicators: false,
  async redirects() {
    return Object.entries(RENAMED_COMPONENTS).map(([from, to]) => ({
      source: `/components/${from}`,
      destination: `/components/${to}`,
      statusCode: 301 as const,
    }));
  },
};

export default nextConfig;
