import { KIND_ORDER, type RegistryKind } from "./generated/registry.ts";

export const KIND_LABELS: Record<RegistryKind, string> = {
  component: "组件",
  block: "区块",
  screen: "屏幕",
  ai: "AI",
};

/** 单独输入类型名时精确过滤，避免 AI 匹配到含有 ai 的普通单词。 */
export function kindForQuery(query: string): RegistryKind | undefined {
  const value = query.trim().toLowerCase();
  return KIND_ORDER.find((kind) => value === kind || value === KIND_LABELS[kind].toLowerCase());
}

export function itemDocPath(item: { kind: string; name: string }) {
  if (item.kind === "block") return `/blocks/${item.name}`;
  if (item.kind === "screen") return `/screens/${item.name}`;
  return `/components/${item.name}`;
}
