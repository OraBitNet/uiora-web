/**
 * 公开上下文构建
 * ---------------------------------------------------------------------------
 * llms*.txt、catalog、组件 Markdown 与 Skill 包都面向未登录的读者。
 * free 条目可以完整展示；Pro 条目只允许出现元数据，绝不能带出源码或文件内容。
 * 这里把 tier 判断集中到一处，避免各个端点各写一套导致边界漂移。
 */
import { buildComponentMarkdown } from "@/content/markdown";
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

function summaryFor(item: RegistryItem, locale: Locale): string {
  return locale === "zh" ? (item.descriptionZh ?? item.description) : item.description;
}

function whenToUseFor(item: RegistryItem, locale: Locale): string | undefined {
  return locale === "zh" ? (item.whenToUseZh ?? item.whenToUse) : item.whenToUse;
}

/**
 * Pro 条目的公开 Markdown：只保留定位与安装信息。
 * 不输出 files 清单，更不读取 files[].content，避免任何源码片段进入公开响应。
 */
export function buildProMetadataMarkdown(item: RegistryItem, locale: Locale = "en"): string {
  const lines = [
    `# ${item.title}`,
    "",
    summaryFor(item, locale),
    "",
    `- Kind: ${item.kind}`,
    "- Tier: pro",
    `- Status: ${item.status}`,
    `- Category: ${item.category}`,
    "",
    "## Install",
    "",
    "```bash",
    installCommandFor(item),
    "```",
    "",
    "Source is available to Pro subscribers only. Set `UIORA_PRO_TOKEN` and configure the `@uiora-pro` registry in `components.json` first; `get_component` through the MCP server returns the source after entitlement verification.",
    "",
  ];

  const whenToUse = whenToUseFor(item, locale);
  if (whenToUse) lines.push("## When to use", "", whenToUse, "");

  lines.push("---", "", `Source: uiora docs /components/${item.name}`);
  return lines.join("\n");
}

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
    : installCommandFor(item);
  return `- [${item.title}](${site}/components/${item.name})${marker}${status}: ${
    item.descriptionZh ?? item.description
  } 安装: ${install} · [markdown](${site}/components/${item.name}/markdown)`;
}

/** /llms-small.txt 的单行概览：Pro 项在分类后标注授权层级。 */
export function buildLlmsSmallLine(item: RegistryItem): string {
  const tier = isFreeItem(item) ? "" : ", Pro";
  return `- ${item.name} (${item.category}${tier}, ${item.status}) — ${item.description}`;
}
