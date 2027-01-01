import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { InstallCommand } from "@/components/site/code-block";
import { ContractDetails } from "@/components/site/contract-details";
import {
  ComponentPreview,
  ComponentUsage,
} from "@/components/site/component-sections";
import { ItemHistory } from "@/components/site/changelog";
import { FallbackNotice } from "@/components/site/fallback-notice";
import { PreviewHints } from "@/components/site/preview-hints";
import { PageActions } from "@/components/site/page-actions";
import { DocsShell, DocSection } from "@/components/site/docs-shell";
import type { TocItem } from "@/components/site/docs-shell";
import { getDetail } from "@/content/details";
import { docBlocksFor, docFallbacks } from "@/content/doc-template";
import type { DocBlockContext } from "@/content/doc-template";
import { loadItemDocs } from "@/content/item-docs";
import { buildComponentMarkdown, importSnippetFor } from "@/content/markdown";
import { componentPageItems, getComponentPageItem } from "@/content/generated/registry";
import { statusMeta } from "@/content/status";
import { installCommandFor, siteUrl } from "@/lib/config";
import { Badge } from "@/components/uiora/badge/badge";
import { Breadcrumb } from "@/components/uiora/breadcrumb/breadcrumb";
import { Kbd } from "@/components/uiora/kbd/kbd";
import { contentLocale, localePath } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { localeFromPageParams } from "@/lib/i18n/page";
import { translatorFor } from "@/lib/i18n/server";

function fileLabel(type: string) {
  if (type === "registry:ui") return "组件源码";
  if (type === "registry:lib") return "工具函数";
  return "样式（CSS Modules）";
}

export function generateStaticParams() {
  return componentPageItems.map((item) => ({ slug: item.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await localeFromPageParams(params);
  const item = getComponentPageItem(slug);
  if (!item) return {};

  const description =
    locale === "zh-CN"
      ? (item.descriptionZh ?? item.description)
      : item.description;
  return pageMetadata(locale, `/components/${item.name}`, {
    title: item.title,
    description,
  });
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const locale = await localeFromPageParams(params);
  const item = getComponentPageItem(slug);

  if (!item) {
    notFound();
  }
  const component = item;
  const t = translatorFor(locale);
  const kindLabel = t("sidebar.component");

  const documentation = await loadItemDocs(item);
  const docLocale = contentLocale(locale);
  const resolved = documentation[docLocale];
  const rows = resolved.props;
  const notes = resolved.a11y;
  const markdown = await buildComponentMarkdown(item, docLocale, resolved);
  const detail = getDetail(slug);
  const importSnippet = importSnippetFor(item);
  const whenToUse =
    locale === "zh-CN"
      ? (item.whenToUseZh ?? item.whenToUse)
      : item.whenToUse;

  const related = componentPageItems
    .filter((entry) => entry.kind === item.kind && entry.name !== item.name)
    .slice(0, 6);

  const context: DocBlockContext = {
    hasWhenToUse: true,
    hasWhenNotToUse: true,
    hasUsage: true,
    hasApi: true,
    hasKeyboard: true,
    hasAccessibility: true,
    hasMotion: true,
    hasResponsive: true,
    hasPerformance: true,
    hasAi: true,
  };
  const blocks = docBlocksFor(context, locale);

  const toc: TocItem[] = blocks.map((block) => ({ id: block.id, label: block.label }));
  toc.push({ id: "history", label: t("docBlocks.history") });
  toc.push({ id: "related", label: t("docBlocks.relatedComponent") });

  const SITE = siteUrl();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: item.title,
      description: item.description,
      url: `${SITE}${localePath(locale, `/components/${item.name}`)}`,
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
            <PreviewHints preview={component.preview} frame={(component.preview?.strategy ?? "inline") !== "inline"} />
            <ComponentPreview slug={component.name} title={component.title} preview={component.preview} />
          </>
        );
      case "when-to-use":
        return (
          <p className="s-body">
            {whenToUse || component.descriptionZh || component.description}
          </p>
        );
      case "when-not-to-use":
        return detail?.whenNotToUse?.length ? (
          <ul className="s-list">
            {detail.whenNotToUse.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : (
          <p className="s-body">{docFallbacks.whenNotToUse}</p>
        );
      case "installation":
        return (
          <>
            <InstallCommand command={installCommandFor(component.name)} />
            <p className="s-small">
              首次使用需要先登记 registry，并安装一次 foundation 提供 token，见
              <Link href={localePath(locale, "/docs")}> 安装指南</Link>。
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
        return importSnippet ? (
          <ComponentUsage importSnippet={importSnippet} locale={locale} />
        ) : (
          <p className="s-body">{docFallbacks.usage}</p>
        );
      case "api":
        return (
          <>
            {rows.length ? (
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
            ) : (
              <p className="s-body">{docFallbacks.api}</p>
            )}
            {component.contract ? (
              <div className="s-stack">
                <h3 className="s-h3">接入契约</h3>
                <p className="s-body">
                  契约说明回调签名、状态归属与失败默认行为；接入前按这里的约定实现，不要从截图推断。
                </p>
                <ContractDetails contract={component.contract} />
              </div>
            ) : null}
          </>
        );
      case "keyboard":
        return detail?.keyboard?.length ? (
          <ul className="s-keyboard">
            {detail.keyboard.map((row) => (
              <li key={`${row.keys}-${row.action}`} className="s-keyboard-row">
                <Kbd size="sm" keys={row.keys} />
                <span>{row.action}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="s-body">{docFallbacks.keyboard}</p>
        );
      case "accessibility":
        return notes.length ? (
          <ul className="s-list">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : (
          <p className="s-body">{docFallbacks.accessibility}</p>
        );
      case "motion":
        return <p className="s-body">{detail?.motion ?? docFallbacks.motion}</p>;
      case "responsive":
        return <p className="s-body">{detail?.responsive ?? docFallbacks.responsive}</p>;
      case "performance":
        return <p className="s-body">{detail?.performance ?? docFallbacks.performance}</p>;
      case "ai":
        return <p className="s-body">{detail?.notesForAi ?? docFallbacks.notesForAi}</p>;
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
      <FallbackNotice locale={locale} />
      <div className="s-breadcrumb">
        <Breadcrumb
          ariaLabel={t("common.breadcrumb")}
          items={[
            { label: kindLabel, href: localePath(locale, "/components") },
            { label: item.title },
          ]}
        />
      </div>

      <div className="s-page-head s-page-head-split">
        <div className="s-page-head-main">
          <h1 className="s-h1">{item.title}</h1>
          <p className="s-lede">
            {locale === "zh-CN"
              ? (item.descriptionZh ?? item.description)
              : item.description}
          </p>
          <p className="s-page-meta">
            <Badge size="sm" pill>{kindLabel}</Badge>
            <Badge
              size="sm"
              pill
              tone={statusMeta(item.status).tone}
              title={t(
                item.status === "stable"
                  ? "status.stableDescription"
                  : item.status === "beta"
                    ? "status.betaDescription"
                    : "status.experimentalDescription",
              )}
            >
              {statusMeta(item.status).label}
            </Badge>
          </p>
          <div className="s-page-install">
            <InstallCommand command={installCommandFor(item.name)} />
          </div>
        </div>
        <PageActions markdown={markdown} name={item.name} locale={locale} />
      </div>

      {blocks.map((block) => (
        <DocSection
          key={block.id}
          id={block.id}
          title={block.label}
          contentLocale={locale === "zh-CN" ? undefined : "zh-CN"}
          {...(block.description ? { description: block.description } : {})}
        >
          {blockBody(block.id)}
        </DocSection>
      ))}

      <DocSection
        id="history"
        title={t("docBlocks.history")}
        contentLocale={locale === "zh-CN" ? undefined : "zh-CN"}
      >
        <ItemHistory name={item.name} locale={locale} />
      </DocSection>

      <DocSection id="related" title={t("docBlocks.relatedComponent")}>
        {related.length > 0 ? (
          <div className="s-related-grid">
            {related.map((entry) => (
              <Link
                key={entry.name}
                href={localePath(locale, `/components/${entry.name}`)}
                className="s-related-card"
              >
                <span className="s-related-name">{entry.title}</span>
                <span className="s-related-desc">
                  {locale === "zh-CN"
                    ? (entry.descriptionZh ?? entry.description)
                    : entry.description}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="s-body">{t("docBlocks.noRelatedComponents")}</p>
        )}
      </DocSection>
    </DocsShell>
  );
}
