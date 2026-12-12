import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CodeBlock, InstallCommand } from "@/components/site/code-block";
import {
  ComponentExamples,
  ComponentPreview,
  ComponentUsage,
  CopyPageButton,
} from "@/components/site/component-sections";
import { DocsShell, DocSection } from "@/components/site/docs-shell";
import type { TocItem } from "@/components/site/docs-shell";
import { a11y } from "@/content/a11y";
import { getDetail } from "@/content/details";
import { props } from "@/content/props";
import { componentItems, getRegistryItem } from "@/registry/registry";
import type { RegistryItem } from "@/registry/registry";
import { Breadcrumb } from "@/registry/uiora/breadcrumb/breadcrumb";
import { Kbd } from "@/registry/uiora/kbd/kbd";

type PropRow = (typeof props)[string][number];

function fileLabel(type: string) {
  if (type === "registry:ui") return "组件源码";
  if (type === "registry:lib") return "工具函数";
  return "样式（CSS Modules）";
}

function importSnippetFor(item: RegistryItem) {
  const entry = item.files.find((file) => file.type === "registry:ui");
  if (!entry) return null;
  const importName = item.title.replace(/\s+/g, "");
  return `import { ${importName} } from "@/${entry.target.replace(/\.tsx$/, "")}";`;
}

/** 把详情页内容拼成 Markdown，「复制页面」直接交给剪贴板。 */
function buildMarkdown(
  item: RegistryItem,
  rows: PropRow[],
  notes: string[],
) {
  const detail = getDetail(item.name);
  const lines: string[] = [`# ${item.title}`, "", item.descriptionZh ?? item.description, ""];

  const whenToUse = item.whenToUseZh ?? item.whenToUse;
  if (whenToUse) lines.push("## 何时使用", "", whenToUse, "");
  if (detail?.whenNotToUse?.length) {
    lines.push("## 何时不要使用", "");
    for (const line of detail.whenNotToUse) lines.push(`- ${line}`);
    lines.push("");
  }

  lines.push(
    "## 安装",
    "",
    "```bash",
    `npx shadcn@latest add @uiora/${item.name}`,
    "```",
    "",
    "文件位置：",
    "",
  );
  for (const file of item.files) lines.push(`- \`${file.target}\`（${fileLabel(file.type)}）`);
  lines.push("");

  const importSnippet = importSnippetFor(item);
  if (importSnippet) {
    lines.push("## 用法", "", "```tsx", importSnippet, "```", "");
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

export function generateStaticParams() {
  return componentItems.map((item) => ({ slug: item.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  if (!item) return {};

  return {
    title: item.title,
    description: item.descriptionZh ?? item.description,
    alternates: {
      canonical: `/components/${item.name}`,
    },
    openGraph: {
      title: `${item.title} · uiora`,
      description: item.descriptionZh ?? item.description,
      url: `/components/${item.name}`,
    },
  };
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);

  if (!item) {
    notFound();
  }

  const rows: PropRow[] = props[slug] ?? [];
  const notes = a11y[slug] ?? [];
  const detail = getDetail(slug);
  const importSnippet = importSnippetFor(item);
  const whenToUse = item.whenToUseZh ?? item.whenToUse;

  const related = componentItems
    .filter((entry) => entry.category === item.category && entry.name !== item.name)
    .slice(0, 6);

  const toc: TocItem[] = [{ id: "preview", label: "预览" }];
  if (whenToUse) toc.push({ id: "when-to-use", label: "何时使用" });
  if (detail?.whenNotToUse?.length) toc.push({ id: "when-not-to-use", label: "何时不要使用" });
  toc.push({ id: "installation", label: "安装" });
  if (importSnippet) toc.push({ id: "usage", label: "用法" });
  toc.push({ id: "examples", label: "示例" });
  if (rows.length > 0) toc.push({ id: "api", label: "API 参考" });
  if (detail?.keyboard?.length) toc.push({ id: "keyboard", label: "键盘交互" });
  if (notes.length > 0) toc.push({ id: "accessibility", label: "可访问性" });
  if (detail?.motion) toc.push({ id: "motion", label: "动效" });
  if (detail?.responsive) toc.push({ id: "responsive", label: "响应式" });
  if (detail?.performance) toc.push({ id: "performance", label: "性能" });
  if (detail?.notesForAi) toc.push({ id: "ai", label: "AI 说明" });
  if (related.length > 0) toc.push({ id: "related", label: "相关组件" });

  return (
    <DocsShell toc={toc}>
      <div className="s-breadcrumb">
        <Breadcrumb
          ariaLabel="面包屑"
          items={[{ label: "组件", href: "/components" }, { label: item.title }]}
        />
      </div>

      <div className="s-page-head s-page-head-split">
        <div className="s-page-head-main">
          <h1 className="s-h1">{item.title}</h1>
          <p className="s-lede">{item.descriptionZh ?? item.description}</p>
        </div>
        <div className="s-page-actions">
          <CopyPageButton markdown={buildMarkdown(item, rows, notes)} />
        </div>
      </div>

      <DocSection id="preview" title="预览">
        <ComponentPreview slug={item.name} />
      </DocSection>

      {whenToUse ? (
        <DocSection id="when-to-use" title="何时使用">
          <p className="s-body">{whenToUse}</p>
        </DocSection>
      ) : null}

      {detail?.whenNotToUse?.length ? (
        <DocSection id="when-not-to-use" title="何时不要使用">
          <ul className="s-list">
            {detail.whenNotToUse.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </DocSection>
      ) : null}

      <DocSection id="installation" title="安装">
        <InstallCommand command={`npx shadcn@latest add @uiora/${item.name}`} />
        <p className="s-small">
          首次使用需要先登记 registry，并安装一次 foundation 提供 token，见
          <Link href="/docs"> 安装指南</Link>。
        </p>
        <div className="s-table-wrap">
          <table className="s-table">
            <thead>
              <tr>
                <th scope="col">文件位置</th>
                <th scope="col">说明</th>
              </tr>
            </thead>
            <tbody>
              {item.files.map((file) => (
                <tr key={file.target}>
                  <td>
                    <code>{file.target}</code>
                  </td>
                  <td>{fileLabel(file.type)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {item.dependencies?.length || item.registryDependencies?.length ? (
          <p className="s-small">
            依赖：
            {[...(item.dependencies ?? []), ...(item.registryDependencies ?? [])].join("、")}
          </p>
        ) : null}
      </DocSection>

      {importSnippet ? (
        <DocSection id="usage" title="用法">
          <p className="s-body">从安装目录导入，直接放进页面即可；样式由组件自带的 CSS Modules 提供。</p>
          <CodeBlock code={importSnippet} />
          <ComponentUsage slug={item.name} />
        </DocSection>
      ) : null}

      <DocSection id="examples" title="示例">
        <ComponentExamples slug={item.name} />
      </DocSection>

      {rows.length > 0 ? (
        <DocSection id="api" title="API 参考">
          <div className="s-table-wrap">
            <table className="s-table">
              <thead>
                <tr>
                  <th scope="col">属性</th>
                  <th scope="col">类型</th>
                  <th scope="col">默认</th>
                  <th scope="col">说明</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name}>
                    <td>
                      <code>{row.name}</code>
                    </td>
                    <td>
                      <code>{row.type}</code>
                    </td>
                    <td>{row.defaultValue ?? "无"}</td>
                    <td>{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DocSection>
      ) : null}

      {detail?.keyboard?.length ? (
        <DocSection id="keyboard" title="键盘交互">
          <ul className="s-keyboard">
            {detail.keyboard.map((row) => (
              <li key={`${row.keys}-${row.action}`} className="s-keyboard-row">
                <Kbd size="sm" keys={row.keys} />
                <span>{row.action}</span>
              </li>
            ))}
          </ul>
        </DocSection>
      ) : null}

      {notes.length > 0 ? (
        <DocSection id="accessibility" title="可访问性">
          <ul className="s-list">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </DocSection>
      ) : null}

      {detail?.motion ? (
        <DocSection id="motion" title="动效">
          <p className="s-body">{detail.motion}</p>
        </DocSection>
      ) : null}

      {detail?.responsive ? (
        <DocSection id="responsive" title="响应式">
          <p className="s-body">{detail.responsive}</p>
        </DocSection>
      ) : null}

      {detail?.performance ? (
        <DocSection id="performance" title="性能">
          <p className="s-body">{detail.performance}</p>
        </DocSection>
      ) : null}

      {detail?.notesForAi ? (
        <DocSection id="ai" title="AI 说明">
          <p className="s-body">{detail.notesForAi}</p>
        </DocSection>
      ) : null}

      {related.length > 0 ? (
        <DocSection id="related" title="相关组件">
          <div className="s-related-grid">
            {related.map((entry) => (
              <Link
                key={entry.name}
                href={`/components/${entry.name}`}
                className="s-related-card"
              >
                <span className="s-related-name">{entry.title}</span>
                <span className="s-related-desc">
                  {entry.descriptionZh ?? entry.description}
                </span>
              </Link>
            ))}
          </div>
        </DocSection>
      ) : null}
    </DocsShell>
  );
}