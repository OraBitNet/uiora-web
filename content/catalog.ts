/**
 * 机器可读目录（catalog）
 * ---------------------------------------------------------------------------
 * 面向 AI 与检索：在 registry 元数据之上补一层 keywords 与 useCases，
 * 供 MCP 的 search/list 与 `npx shadcn add` 之前的选型参考。
 * 组件清单仍以 registry.ts 为唯一事实来源，这里只做派生，不另建平行清单。
 */
import { registry, type RegistryItem } from "@/content/generated/registry";
import { installCommandFor } from "@/content/public-context";

const CATEGORY_EN: Record<string, string> = {
  基础: "foundation",
  选择: "selection",
  选择器: "picker",
  开关: "toggle",
  按钮: "button",
  手势: "gesture",
  菜单: "menu",
  文本输入: "text-input",
  滑块: "slider",
  编辑: "editor",
  导航: "navigation",
  应用外壳: "app-shell",
  展开: "expand",
  卡片: "card",
  浮层: "overlay",
  消息: "message",
  进度: "progress",
  图表: "chart",
  头像: "avatar",
  表格: "table",
  活动: "activity",
  媒体: "media",
  文本效果: "text-effects",
  认证: "auth",
  设置: "settings",
};

export interface CatalogEntry {
  name: string;
  title: string;
  type: RegistryItem["type"];
  kind: RegistryItem["kind"];
  tier: RegistryItem["tier"];
  description: string;
  category: string;
  keywords: string[];
  useCases: string[];
  dependencies: string[];
  /** 只保留文件落点元数据，永远不包含 files[].content。 */
  files: Array<Pick<RegistryItem["files"][number], "path" | "target" | "type">>;
  install: string;
}

function keywordsFor(item: RegistryItem): string[] {
  const set = new Set<string>();
  set.add(item.name);
  for (const token of item.name.split("-")) set.add(token);
  for (const token of item.title.toLowerCase().split(/\s+/)) {
    if (token) set.add(token);
  }
  const category = CATEGORY_EN[item.category];
  if (category) {
    set.add(category);
    set.add(category.replace(/-/g, " "));
  }
  return [...set];
}

function useCasesFor(item: RegistryItem): string[] {
  const text = item.whenToUse;
  if (!text) return [];
  return text
    .split(/\.\s+/)
    .map((line) => line.trim().replace(/\.$/, ""))
    .filter(Boolean);
}

export function buildCatalog() {
  const items: CatalogEntry[] = registry.map((item) => ({
    name: item.name,
    title: item.title,
    type: item.type,
    kind: item.kind,
    tier: item.tier,
    description: item.description,
    category: CATEGORY_EN[item.category] ?? item.category,
    keywords: keywordsFor(item),
    useCases: useCasesFor(item),
    dependencies: item.dependencies ?? [],
    files: item.files.map(({ path, target, type }) => ({ path, target, type })),
    install: installCommandFor(item),
  }));

  return {
    name: "uiora",
    homepage: "https://ui.orabit.net",
    registry: "https://registry.orabit.net/r/registry.json",
    count: items.length,
    items,
  };
}
