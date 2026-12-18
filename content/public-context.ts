/**
 * 公开上下文构建
 * ---------------------------------------------------------------------------
 * llms*.txt、catalog、组件 Markdown 与 Skill 包都面向未登录的读者。
 * free 条目可以完整展示；Pro 条目只允许出现元数据，绝不能带出源码或文件内容。
 * 这里把 tier 判断集中到一处，避免各个端点各写一套导致边界漂移。
 */
import {
  buildComponentMarkdown,
  buildProMetadataMarkdown,
  itemDocPath,
} from "@/content/markdown";
import type { Locale } from "@/content/i18n";
import type { RegistryItem } from "@/content/generated/registry";

/** 判断条目是否属于可公开完整阅读的 free 层。 */
export function isFreeItem(item: RegistryItem): boolean {
  return item.tier === "free";
}

/** 免费走 @uiora，Pro 走 @uiora-pro；所有公开文本必须使用同一个安装命令。 */
export function installCommandFor(item: RegistryItem): string {
  const scope = isFreeItem(item) ? "@uiora" : "@uiora-pro";
  return `npx shadcn@latest add ${scope}/${item.name}`;
}

export { buildProMetadataMarkdown };

/** 公开 Markdown 的唯一入口：free 完整、Pro 仅元数据。 */
export function buildPublicComponentMarkdown(
  item: RegistryItem,
  locale: Locale = "en",
): string {
  return isFreeItem(item)
    ? buildComponentMarkdown(item, locale)
    : buildProMetadataMarkdown(item, locale);
}

/**
 * /llms.txt 的单行索引：Pro 项带标记，安装命令不会误用 @uiora。
 * free 项保留完整的 registry URL，agent 不需要先配置 components.json 也能安装。
 */
export function buildLlmsIndexLine(
  item: RegistryItem,
  site: string,
  registryUrl: string,
): string {
  const marker = isFreeItem(item) ? "" : " [Pro]";
  const status = ` [${item.status}]`;
  const install = isFreeItem(item)
    ? `npx shadcn@latest add ${registryUrl}/r/${item.name}.json`
    : `获取 Pro 访问: ${site}/account/pro-access`;
  const path = itemDocPath(item);
  return `- [${item.title}](${site}${path})${marker}${status}: ${
    item.descriptionZh ?? item.description
  } 安装: ${install} · [markdown](${site}${path}/markdown)`;
}

/** /llms-small.txt 的单行概览：Pro 项在分类后标注授权层级。 */
export function buildLlmsSmallLine(item: RegistryItem): string {
  const tier = isFreeItem(item) ? "" : ", Pro";
  return `- ${item.name} (${item.category}${tier}, ${item.status}) — ${item.description}`;
}
