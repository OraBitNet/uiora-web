/**
 * 组件页 Markdown 构建
 * ---------------------------------------------------------------------------
 * 详情页的「复制页面」按钮与 `/components/[slug]/markdown` 接口、`/llms-full.txt`
 * 以及 MCP 的 `get_component` 都复用这里的同一份拼装逻辑，保证三处输出完全一致。
 * locale 控制摘要与 Props/可访问性语言：en 走英文覆盖层（缺失逐条回退中文），
 * zh 用中文主源；details 章节（键盘/动效等）仍为中文，待 Phase 4 再英文化。
 */
import { getDetail } from "@/content/details";
import { defaultApiTitle } from "@/content/doc-template";
import { componentCodeExampleFor } from "@/content/component-examples";
import { blockCodeExampleFor } from "@/content/block-examples";
import generatedExamples from "@/content/generated/examples.json";
import type { RegistryItem } from "@/content/generated/registry";
import { resolveItemDocs } from "@/content/item-docs";
import type { Locale, ResolvedItemDocs } from "@/content/item-docs";
import { itemDocPath } from "@/content/library";
import { installCommandFor, registryItemUrl, siteUrl } from "@/lib/config";
import { formatContractMarkdown } from "@/lib/contract";

function fileLabel(file: RegistryItem["files"][number]) {
  if (file.type === "registry:ui") return "component source";
  if (file.type === "registry:lib") return "utility";
  if (file.target.endsWith(".css")) return "style";
  if (file.target.endsWith(".data.ts")) return "sample data";
  return "supporting file";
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

/**
 * 拼装单个组件的 Markdown。英文摘要在前，事实章节沿用 content/ 里的中文文案。
 * 同一份字符串既用于站点「复制页面」，也用于 AI 可读接口，避免两套逻辑漂移。
 */
export async function buildComponentMarkdown(
  item: RegistryItem,
  locale: Locale = "zh",
  resolved?: ResolvedItemDocs,
): Promise<string> {
  const documentation = resolved ?? (await resolveItemDocs(item, locale));
  const rows = documentation.props;
  const notes = documentation.a11y;
  const detail = getDetail(item.name);

  const summary = locale === "zh" ? (item.descriptionZh ?? item.description) : item.description;
  const whenToUse = locale === "zh" ? (item.whenToUseZh ?? item.whenToUse) : item.whenToUse;

  const lines: string[] = [
    `# ${item.title}`,
    "",
    `Status: ${item.status}`,
    "",
    summary,
    "",
  ];

  if (whenToUse) {
    lines.push(locale === "zh" ? "## 何时使用" : "## When to use", "", whenToUse, "");
  }
  if (item.contract) {
    lines.push(formatContractMarkdown(item.contract), "");
  }
  if (detail?.whenNotToUse?.length) {
    lines.push("## When not to use", "");
    for (const line of detail.whenNotToUse) lines.push(`- ${line}`);
    lines.push("");
  }

  lines.push(
    "## Install",
    "",
    `[Set up @uiora and foundation](${siteUrl()}/docs#registry) once per project.`,
    "",
    "```bash",
    installCommandFor(item.name),
    "```",
    "",
    "## Files",
    "",
  );
  for (const file of item.files) lines.push(`- \`${file.target}\` (${fileLabel(file)})`);
  lines.push("");

  const importSnippet = importSnippetFor(item);
  if (importSnippet) {
    lines.push(
      "## Usage",
      "",
      "```tsx",
      detail?.usage ?? importSnippet,
      "```",
      "",
    );
  }

  const componentExample = item.type === "registry:ui" ? componentCodeExampleFor(item.name) : undefined;
  if (componentExample) {
    lines.push(
      "## Code",
      "",
      `代码文件：\`${componentExample.filename}\``,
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
    lines.push(
      `## ${defaultApiTitle}`,
      "",
      "| 属性 | 类型 | 默认 | 说明 |",
      "| --- | --- | --- | --- |",
    );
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

  const source = item.type === "registry:lib" || item.type === "registry:file"
    ? registryItemUrl(item.name)
    : `${siteUrl()}${itemDocPath(item)}`;
  lines.push("---", "", `来源：${source}`);
  return lines.join("\n");
}

/** 区块 Markdown：在组件 Markdown 基础上补上可直接复制的完整代码。 */
export async function buildBlockMarkdown(
  item: RegistryItem,
  locale: Locale = "zh",
  resolved?: ResolvedItemDocs,
): Promise<string> {
  const base = await buildComponentMarkdown(item, locale, resolved);
  const example = blockCodeExampleFor(item.name);
  const codes = (generatedExamples as { items: Record<string, Record<string, string>> }).items[
    item.name
  ];
  const code = example?.code || (codes ? (codes.Default ?? Object.values(codes)[0] ?? "") : "");
  if (!code) return base;

  const footer = "\n---\n";
  const index = base.lastIndexOf(footer);
  const filename = example ? `代码文件：\`${example.filename}\`\n\n` : "";
  const note = example?.note ? `${example.note}\n\n` : "";
  const section = `## Code\n\n${filename}${note}\`\`\`tsx\n${code}\n\`\`\`\n\n`;
  return index >= 0
    ? `${base.slice(0, index)}\n${section}${base.slice(index + 1)}`
    : `${base}\n${section}`;
}

/** 屏幕 Markdown 与详情页沿用同一份内容。 */
export async function buildScreenMarkdown(
  item: RegistryItem,
  locale: Locale = "en",
  resolved?: ResolvedItemDocs,
): Promise<string> {
  return buildComponentMarkdown(item, locale, resolved);
}
