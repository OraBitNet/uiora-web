/**
 * 公开上下文构建
 * ---------------------------------------------------------------------------
 * llms*.txt、catalog、组件 Markdown 与 Skill 包都面向未登录的读者。
 * 所有条目都是公开的，安装命令与可读上下文只有一套。
 */
import { buildComponentMarkdown, itemDocPath } from "@/content/markdown";
import type { Locale } from "@/content/i18n";
import type { RegistryItem } from "@/content/generated/registry";

/** 全部条目统一走 @uiora。 */
export function installCommandFor(item: RegistryItem): string {
  return `npx shadcn@latest add @uiora/${item.name}`;
}

/** 公开 Markdown 的唯一入口。 */
export function buildPublicComponentMarkdown(
  item: RegistryItem,
  locale: Locale = "en",
): string {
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
  return `- ${item.name} (${item.category}, ${item.status}) — ${item.description}`;
}
