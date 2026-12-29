/** 公开链接和安装命令使用正式 registry，本地回源地址只用于获取构建输入和预览。 */
export const REGISTRY_URL = "https://registry.orabit.net";
export const REGISTRY_TEMPLATE = `${REGISTRY_URL}/r/{name}.json`;

export function siteUrl(): string {
  return new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://ui.orabit.net").origin;
}

export const MCP_URL = `${siteUrl()}/api/mcp`;

export function registryItemUrl(name: string): string {
  return `${REGISTRY_URL}/r/${name}.json`;
}

export function installCommandFor(...names: string[]): string {
  return `npx shadcn@latest add ${names.map((name) => `@uiora/${name}`).join(" ")}`;
}
