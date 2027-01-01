/**
 * 公开上下文构建
 * ---------------------------------------------------------------------------
 * 文档、MCP 和 llms 使用同一份清单、详情路径和安装命令。
 */
import { buildBlockMarkdown, buildComponentMarkdown } from "@/content/markdown";
import { itemDocPath, KIND_LABELS } from "@/content/library";
import type { Locale } from "@/content/item-docs";
import { libraryKindItems } from "./kind-counts.ts";
import {
  KIND_ORDER,
  kindCounts,
  libraryItems,
  type RegistryItem,
} from "@/content/generated/registry";
import { installCommandFor, MCP_URL, REGISTRY_TEMPLATE, registryItemUrl, siteUrl } from "@/lib/config";

/** 公开 Markdown 的唯一入口。 */
export async function buildPublicComponentMarkdown(
  item: RegistryItem,
  locale: Locale = "en",
): Promise<string> {
  if (item.kind === "block") return await buildBlockMarkdown(item, locale);
  return await buildComponentMarkdown(item, locale);
}

/** 三种文本索引都提供独立可用的安装说明和 AI 入口。 */
export function libraryLinks() {
  const site = siteUrl();
  return [
    `- MCP (2026-07-28): ${MCP_URL}`,
    `- uiora skill: ${site}/skills/uiora/SKILL.md`,
    `- Migration skill: ${site}/skills/migrate-from-shadcn/SKILL.md`,
    `- Registry index: ${registryItemUrl("registry")}`,
    `- Catalog: ${registryItemUrl("catalog")}`,
    `- Library: ${libraryKindItems.join(" · ")}`,
    "",
    `Set registries["@uiora"] to "${REGISTRY_TEMPLATE}" in components.json.`,
    `Run ${installCommandFor("foundation")} once and import "@/components/uiora/foundation.css".`,
    `Install items with ${installCommandFor("<name>")}.`,
  ];
}

export function buildLlmsIndexLine(item: RegistryItem): string {
  const site = siteUrl();
  const status = ` [${item.status}]`;
  const install = installCommandFor(item.name);
  const path = itemDocPath(item);
  return `- [${item.title}](${site}${path})${status}: ${
    item.descriptionZh ?? item.description
  } 安装: ${install} · [markdown](${site}${path}/markdown)`;
}

/** /llms-small.txt 的单行概览。 */
export function buildLlmsSmallLine(item: RegistryItem): string {
  return `- ${item.name} (${item.kind}, ${item.status}) — ${item.description}`;
}

const ENGLISH_TITLES = { component: "Components", block: "Blocks", screen: "Screens", ai: "AI" };

/** 共享同一份可浏览范围和顺序，空的交付形态也保留入口。 */
export function librarySections(render: (item: RegistryItem) => string, locale: Locale = "en") {
  const titles = locale === "zh" ? KIND_LABELS : ENGLISH_TITLES;
  return KIND_ORDER.flatMap((kind) => {
    const items = libraryItems.filter((item) => item.kind === kind);
    const empty = locale === "zh" ? "暂无条目。" : "No items yet.";
    const heading =
      locale === "zh"
        ? `${titles[kind]}（${kindCounts[kind]}）`
        : `${titles[kind]} (${kindCounts[kind]})`;
    return [
      `## ${heading}`,
      "",
      ...(items.length ? items.map(render) : [empty]),
      "",
    ];
  });
}
