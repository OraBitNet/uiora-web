/**
 * 组件页 Markdown 构建
 * ---------------------------------------------------------------------------
 * 详情页的「复制页面」按钮与 `/components/[slug]/markdown` 接口、`/llms-full.txt`
 * 以及 MCP 的 `get_component` 都复用这里的同一份拼装逻辑，保证三处输出完全一致。
 * locale 控制摘要与 Props/可访问性语言：en 走英文覆盖层（缺失逐条回退中文），
 * zh 用中文主源；details 章节（键盘/动效等）仍为中文，待 Phase 4 再英文化。
 */
import { getDetail } from "@/content/details";
import { componentCodeExampleFor } from "@/content/component-examples";
import { blockCodeExampleFor } from "@/content/block-examples";
import generatedExamples from "@/content/generated/examples.json";
import { resolveA11y, resolvePropRows, type Locale } from "@/content/i18n";
import type { RegistryItem } from "@/content/generated/registry";

function fileLabel(type: string) {
  if (type === "registry:ui") return "component source";
  if (type === "registry:lib") return "utility";
  return "style (CSS Modules)";
}

/** 从首个 registry:ui 文件推导导入语句，供「用法」章节展示。 */
export function importSnippetFor(item: RegistryItem) {
  const entry = item.files.find((file) => file.type === "registry:ui");
  if (!entry) return null;
  // 导出名按组件名转 PascalCase，标题可能为了展示加了空格或调整了词序。
  const importName = item.name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return `import { ${importName} } from "@/${entry.target.replace(/\.tsx$/, "")}";`;
}

/** 组件、区块与整屏在站点上的详情页路径。 */
export function itemDocPath(item: RegistryItem): string {
  if (item.kind === "block") return `/blocks/${item.name}`;
  if (item.kind === "screen") return `/screens/${item.name}`;
  return `/components/${item.name}`;
}

/**
 * Pro 条目的公开 Markdown：只保留定位与安装信息。
 * 不输出 files 清单，更不读取 files[].content，避免任何源码片段进入公开响应。
 */
export function buildProMetadataMarkdown(item: RegistryItem, locale: Locale = "en"): string {
  const summary = locale === "zh" ? (item.descriptionZh ?? item.description) : item.description;
  const whenToUse =
    locale === "zh" ? (item.whenToUseZh ?? item.whenToUse) : item.whenToUse;
  const lines = [
    `# ${item.title}`,
    "",
    summary,
    "",
    `- Kind: ${item.kind}`,
    "- Tier: pro",
    `- Status: ${item.status}`,
    `- Category: ${item.category}`,
    "",
    "## Install",
    "",
    "```bash",
    `npx shadcn@latest add @uiora-pro/${item.name}`,
    "```",
    "",
    "Source is available to Pro subscribers only. Set `UIORA_PRO_TOKEN` and configure the `@uiora-pro` registry in `components.json` first; `get_component` through the MCP server returns the source after entitlement verification.",
    "",
  ];

  if (whenToUse) lines.push("## When to use", "", whenToUse, "");

  lines.push("---", "", `Source: uiora docs ${itemDocPath(item)}`);
  return lines.join("\n");
}

/**
 * 拼装单个组件的 Markdown。英文摘要在前，事实章节沿用 content/ 里的中文文案。
 * 同一份字符串既用于站点「复制页面」，也用于 AI 可读接口，避免两套逻辑漂移。
 */
export function buildComponentMarkdown(item: RegistryItem, locale: Locale = "zh"): string {
  const rows = resolvePropRows(item.name, locale);
  const notes = resolveA11y(item.name, locale);
  const detail = getDetail(item.name);

  const summary = locale === "zh" ? (item.descriptionZh ?? item.description) : item.description;
  const whenToUse = locale === "zh" ? (item.whenToUseZh ?? item.whenToUse) : item.whenToUse;

  const lines: string[] = [
    `# ${item.title}`,
    "",
    `Status: ${item.status} · Tier: ${item.tier}`,
    "",
    summary,
    "",
  ];

  if (whenToUse) {
    lines.push(locale === "zh" ? "## 何时使用" : "## When to use", "", whenToUse, "");
  }
  if (detail?.whenNotToUse?.length) {
    lines.push("## When not to use", "");
    for (const line of detail.whenNotToUse) lines.push(`- ${line}`);
    lines.push("");
  }

  lines.push(
    "## Install",
    "",
    "```bash",
    `npx shadcn@latest add ${item.tier === "pro" ? "@uiora-pro" : "@uiora"}/${item.name}`,
    "```",
    "",
    "## Files",
    "",
  );
  for (const file of item.files) lines.push(`- \`${file.target}\` (${fileLabel(file.type)})`);
  lines.push("");

  const importSnippet = importSnippetFor(item);
  if (importSnippet) {
    lines.push("## Usage", "", "```tsx", importSnippet, "```", "");
  }

  const componentExample = item.type === "registry:ui" ? componentCodeExampleFor(item.name) : undefined;
  if (componentExample) {
    lines.push(
      "## Code",
      "",
      `示例文件：\`${componentExample.filename}\``,
      "",
      componentExample.summary,
      "",
      "```tsx",
      componentExample.code,
      "```",
      "",
    );
    if (componentExample.note) lines.push(componentExample.note, "");
  }

  if (rows.length > 0) {
    lines.push("## API 参考", "", "| 属性 | 类型 | 默认 | 说明 |", "| --- | --- | --- | --- |");
    for (const row of rows) {
      lines.push(
        `| \`${row.name}\` | \`${row.type}\` | ${row.defaultValue ?? "无"} | ${row.description} |`,
      );
    }
    lines.push("");
  }

  if (detail?.keyboard?.length) {
    lines.push("## 键盘交互", "", "| 按键 | 行为 |", "| --- | --- |");
    for (const row of detail.keyboard) lines.push(`| \`${row.keys}\` | ${row.action} |`);
    lines.push("");
  }

  if (notes.length > 0) {
    lines.push("## 可访问性", "");
    for (const note of notes) lines.push(`- ${note}`);
    lines.push("");
  }

  for (const [title, text] of [
    ["动效", detail?.motion],
    ["响应式", detail?.responsive],
    ["性能", detail?.performance],
    ["AI 说明", detail?.notesForAi],
  ] as const) {
    if (text) lines.push(`## ${title}`, "", text, "");
  }

  lines.push("---", "", `来源：uiora 文档站 /components/${item.name}`);
  return lines.join("\n");
}

/** 区块 Markdown：在组件 Markdown 基础上补上可直接复制的示例代码。 */
export function buildBlockMarkdown(item: RegistryItem, locale: Locale = "zh"): string {
  if (item.tier === "pro") return buildProMetadataMarkdown(item, locale);
  const base = buildComponentMarkdown(item, locale).replace(
    `来源：uiora 文档站 /components/${item.name}`,
    `来源：uiora 文档站 /blocks/${item.name}`,
  );
  const example = blockCodeExampleFor(item.name);
  const codes = (generatedExamples as { items: Record<string, Record<string, string>> }).items[
    item.name
  ];
  const code = example?.code || (codes ? (codes.Default ?? Object.values(codes)[0] ?? "") : "");
  if (!code) return base;

  const footer = "\n---\n";
  const index = base.lastIndexOf(footer);
  const filename = example ? `示例文件：\`${example.filename}\`\n\n` : "";
  const note = example?.note ? `${example.note}\n\n` : "";
  const section = `## Code\n\n${filename}${note}\`\`\`tsx\n${code}\n\`\`\`\n\n`;
  return index >= 0
    ? `${base.slice(0, index)}\n${section}${base.slice(index + 1)}`
    : `${base}\n${section}`;
}
