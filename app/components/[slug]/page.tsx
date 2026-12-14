import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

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
import { buildComponentMarkdown, importSnippetFor } from "@/content/markdown";
import { props } from "@/content/props";
import { componentItems, getRegistryItem } from "@/content/generated/registry";
import { siteUrl } from "@/lib/config";
import { Badge } from "@/components/uiora/badge/badge";
import { Breadcrumb } from "@/components/uiora/breadcrumb/breadcrumb";
import { Kbd } from "@/components/uiora/kbd/kbd";

type PropRow = (typeof props)[string][number];

/** registry 的 kind 只用来分组，这里换成读者能直接看懂的中文。 */
const KIND_LABELS: Record<string, string> = {
  component: "组件",
  special: "Special",
  block: "区块",
  screen: "整屏",
};

function kindLabel(kind: string): string {
  return KIND_LABELS[kind] ?? "组件";
}

/** 授权只有两档，缺省按免费处理，保证徽标永远有内容。 */
function tierLabel(tier: string): string {
  return tier === "pro" ? "Pro" : "免费";
}

function fileLabel(type: string) {
  if (type === "registry:ui") return "组件源码";
  if (type === "registry:lib") return "工具函数";
  return "样式（CSS Modules）";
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

  // 上一个 / 下一个按同分类在 registry 里的顺序取，与侧栏顺序一致。
  const siblings = componentItems.filter((entry) => entry.category === item.category);
  const position = siblings.findIndex((entry) => entry.name === item.name);
  const previous = position > 0 ? siblings[position - 1] : undefined;
  const next =
    position >= 0 && position < siblings.length - 1
      ? siblings[position + 1]
      : undefined;

  const jsonHref = `/r/${item.name}.json`;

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

  const SITE = siteUrl();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: item.title,
      description: item.description,
      url: `${SITE}/components/${item.name}`,
      isPartOf: { "@type": "WebSite", name: "uiora", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "组件",
          item: `${SITE}/components`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: item.title,
          item: `${SITE}/components/${item.name}`,
        },
      ],
    },
  ];

  return (
    <DocsShell toc={toc}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
          <p className="s-page-meta">
            <Badge size="sm" pill>
              {item.category}
            </Badge>
            <Badge size="sm" pill>
              {kindLabel(item.kind)}
            </Badge>
            <Badge size="sm" pill tone={item.tier === "pro" ? "info" : "neutral"}>
              {tierLabel(item.tier)}
            </Badge>
          </p>
          <div className="s-page-install">
            <InstallCommand command={`npx shadcn@latest add @uiora/${item.name}`} />
          </div>
        </div>
        <div className="s-page-actions">
          <CopyPageButton markdown={buildComponentMarkdown(item)} />
          <Link
            className="s-page-action"
            href={jsonHref}
            target="_blank"
            rel="noreferrer"
          >
            查看源码
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.75} />
          </Link>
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

      <DocSection id="installation" title="安装" description="一条命令把源码装进项目，文件落点与依赖列在下面。">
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
                    <code className="s-path">{file.target}</code>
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
        <DocSection id="usage" title="用法" description="从安装目录导入，直接放进页面；样式由组件自带的 CSS Modules 提供。">
          <CodeBlock code={importSnippet} language="tsx" />
          <ComponentUsage slug={item.name} />
        </DocSection>
      ) : null}

      <DocSection id="examples" title="示例" description="更多变体与状态，每段代码都可以直接复制。">
        <ComponentExamples slug={item.name} />
      </DocSection>

      {rows.length > 0 ? (
        <DocSection id="api" title="API 参考" description="全部 props、类型与默认值；类型过长时在表格内横向滚动。">
          <div className="s-table-wrap">
            <table className="s-table s-api-table">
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

      {previous || next ? (
        <nav className="s-page-pager" aria-label={`${item.category}组件的上一个与下一个`}>
          {previous ? (
            <Link
              className="s-pager-link s-pager-prev"
              href={`/components/${previous.name}`}
            >
              <span className="s-pager-label">
                <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.75} />
                上一个
              </span>
              <span className="s-pager-title">{previous.title}</span>
            </Link>
          ) : null}
          {next ? (
            <Link
              className="s-pager-link s-pager-next"
              href={`/components/${next.name}`}
            >
              <span className="s-pager-label">
                下一个
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.75} />
              </span>
              <span className="s-pager-title">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </DocsShell>
  );
}