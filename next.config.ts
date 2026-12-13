import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker 部署只带运行时需要的文件，镜像体积与启动时间都由 standalone 决定。
  output: "standalone",
  // pg 含原生依赖，交给 Node 运行时加载，不参与 Turbopack 打包。
  serverExternalPackages: ["pg"],
};

export default nextConfig;
