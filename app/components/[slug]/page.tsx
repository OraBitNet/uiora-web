import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { InstallCommand } from "@/components/site/code-block";
import { ContractDetails } from "@/components/site/contract-details";
import {
  ComponentCode,
  ComponentPreview,
  ComponentUsage,
  CopyPageButton,
} from "@/components/site/component-sections";
import { ItemHistory } from "@/components/site/changelog";
import { PreviewHints } from "@/components/site/preview-hints";
import { SaveButton } from "@/components/site/save-button";
import { DocsShell, DocSection } from "@/components/site/docs-shell";
import type { TocItem } from "@/components/site/docs-shell";
import { a11y } from "@/content/a11y";
import { getItemChangeCount } from "@/content/changelog";
import { getDetail } from "@/content/details";
import { docBlocksFor } from "@/content/doc-template";
import type { DocBlockContext } from "@/content/doc-template";
import { buildComponentMarkdown, importSnippetFor } from "@/content/markdown";
import { componentCodeExampleFor } from "@/content/component-examples";
import { props } from "@/content/props";
import { componentItems, getRegistryItem } from "@/content/generated/registry";
import { statusMeta } from "@/content/status";
import { registryUrl, siteUrl } from "@/lib/config";
import { Badge } from "@/components/uiora/badge/badge";
import { Breadcrumb } from "@/components/uiora/breadcrumb/breadcrumb";
import { Kbd } from "@/components/uiora/kbd/kbd";

type PropRow = (typeof props)[string][number];

/** registry 的 kind 只用来分组，这里换成读者能直接看懂的中文。 */
const KIND_LABELS: Record<string, string> = {
  component: "组件",
  ai: "AI",
  block: "区块",
  screen: "屏幕",
};

function kindLabel(kind: string): string {
  return KIND_LABELS[kind] ?? "组件";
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
  if (item?.type !== "registry:ui") return {};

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

  if (item?.type !== "registry:ui") {
    notFound();
  }
  const component = item;

  const rows: PropRow[] = props[slug] ?? [];
  const notes = a11y[slug] ?? [];
  const detail = getDetail(slug);
  const importSnippet = importSnippetFor(item);
  const whenToUse = item.whenToUseZh ?? item.whenToUse;
  const changeCount = getItemChangeCount(slug);

  const related = componentItems
    .filter((entry) => entry.kind === item.kind && entry.name !== item.name)
    .slice(0, 6);

  const jsonHref = `${registryUrl()}/r/${item.name}.json`;

  const context: DocBlockContext = {
    hasWhenToUse: Boolean(whenToUse),
    hasWhenNotToUse: Boolean(detail?.whenNotToUse?.length),
    hasUsage: Boolean(importSnippet),
    hasCode: Boolean(componentCodeExampleFor(item.name)),
    hasApi: rows.length > 0,
    hasKeyboard: Boolean(detail?.keyboard?.length),
    hasAccessibility: notes.length > 0,
    hasMotion: Boolean(detail?.motion),
    hasResponsive: Boolean(detail?.responsive),
    hasPerformance: Boolean(detail?.performance),
    hasAi: Boolean(detail?.notesForAi),
  };
  const blocks = docBlocksFor(context);

  const toc: TocItem[] = blocks.map((block) => ({ id: block.id, label: block.label }));
  if (item.contract) toc.push({ id: "contract", label: "接入契约" });
  if (changeCount > 0) toc.push({ id: "history", label: "更新历史" });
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

  function blockBody(id: string) {
    switch (id) {
      case "preview":
        return (
          <>
            <PreviewHints preview={component.preview} />
            <ComponentPreview slug={component.name} title={component.title} preview={component.preview} />
          </>
        );
      case "when-to-use":
        return <p className="s-body">{whenToUse}</p>;
      case "when-not-to-use":
        return (
          <ul className="s-list">
            {detail?.whenNotToUse?.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        );
      case "installation":
        return (
          <>
            <InstallCommand command={`npx shadcn@latest add @uiora/${component.name}`} />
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
                  {component.files.map((file) => (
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
            {component.dependencies?.length || component.registryDependencies?.length ? (
              <p className="s-small">
                依赖：
                {[...(component.dependencies ?? []), ...(component.registryDependencies ?? [])].join("、")}
              </p>
            ) : null}
          </>
        );
      case "usage":
        return <ComponentUsage slug={component.name} importSnippet={importSnippet} />;
      case "code":
        return <ComponentCode slug={component.name} />;
      case "api":
        return (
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
        );
      case "keyboard":
        return (
          <ul className="s-keyboard">
            {detail?.keyboard?.map((row) => (
              <li key={`${row.keys}-${row.action}`} className="s-keyboard-row">
                <Kbd size="sm" keys={row.keys} />
                <span>{row.action}</span>
              </li>
            ))}
          </ul>
        );
      case "accessibility":
        return (
          <ul className="s-list">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        );
      case "motion":
        return <p className="s-body">{detail?.motion}</p>;
      case "responsive":
        return <p className="s-body">{detail?.responsive}</p>;
      case "performance":
        return <p className="s-body">{detail?.performance}</p>;
      case "ai":
        return <p className="s-body">{detail?.notesForAi}</p>;
      default:
        return null;
    }
  }

  return (
    <DocsShell toc={toc} markdownHref={`/components/${item.name}/markdown`}>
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
              {kindLabel(item.kind)}
            </Badge>
            <Badge
              size="sm"
              pill
              tone={statusMeta(item.status).tone}
              title={statusMeta(item.status).description}
            >
              {statusMeta(item.status).label}
            </Badge>
          </p>
          <div className="s-page-install">
            <InstallCommand command={`npx shadcn@latest add @uiora/${item.name}`} />
          </div>
        </div>
        <div className="s-page-actions">
          <SaveButton name={item.name} />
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

      {blocks.map((block) => (
        <DocSection
          key={block.id}
          id={block.id}
          title={block.label}
          {...(block.description ? { description: block.description } : {})}
        >
          {blockBody(block.id)}
        </DocSection>
      ))}

      {item.contract ? (
        <DocSection id="contract" title="接入契约">
          <p className="s-body">
            契约说明回调签名、状态归属与失败默认行为；接入前按这里的约定实现，不要从截图推断。
          </p>
          <ContractDetails contract={item.contract} />
        </DocSection>
      ) : null}

      {changeCount > 0 ? (
        <DocSection id="history" title="更新历史">
          <ItemHistory name={item.name} />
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
