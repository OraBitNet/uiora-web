/**
 * 公开上下文构建
 * ---------------------------------------------------------------------------
 * llms*.txt、catalog、组件 Markdown 与 Skill 包都面向未登录的读者。
 * 所有条目都是公开的，安装命令与可读上下文只有一套。
 */
import { buildBlockMarkdown, buildComponentMarkdown } from "@/content/markdown";
import { itemDocPath, KIND_LABELS } from "@/content/library";
import type { Locale } from "@/content/i18n";
import { KIND_ORDER, libraryItems, type RegistryItem } from "@/content/generated/registry";

/** 全部条目统一走 @uiora。 */
export function installCommandFor(item: Pick<RegistryItem, "name">): string {
  return `npx shadcn@latest add @uiora/${item.name}`;
}

/** 公开 Markdown 的唯一入口。 */
export function buildPublicComponentMarkdown(
  item: RegistryItem,
  locale: Locale = "en",
): string {
  if (item.kind === "block") return buildBlockMarkdown(item, locale);
  return buildComponentMarkdown(item, locale);
}

/**
 * /llms.txt 的单行索引：保留完整的 registry URL，agent 不需要先配置
 * components.json 也能安装。
 */
export function buildLlmsIndexLine(
  item: RegistryItem,
  site: string,
  registryUrl: string,
): string {
  const status = ` [${item.status}]`;
  const install = `npx shadcn@latest add ${registryUrl}/r/${item.name}.json`;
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
    return [`## ${titles[kind]}`, "", ...(items.length ? items.map(render) : [empty]), ""];
  });
}
