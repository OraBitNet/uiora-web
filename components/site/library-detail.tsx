import type { Metadata } from "next";
import Link from "next/link";

import { InstallCommand } from "@/components/site/code-block";
import { ComponentUsage } from "@/components/site/component-sections";
import { ContractDetails } from "@/components/site/contract-details";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import type { TocItem } from "@/components/site/docs-shell";
import { ItemHistory } from "@/components/site/changelog";
import { FallbackNotice } from "@/components/site/fallback-notice";
import { PageActions } from "@/components/site/page-actions";
import { Preview } from "@/components/site/preview";
import { PreviewHints } from "@/components/site/preview-hints";
import { blockCodeExampleFor } from "@/content/block-examples";
import { getItemChangeCount } from "@/content/changelog";
import { docBlocksFor } from "@/content/doc-template";
import type { DocBlockContext } from "@/content/doc-template";
import { getDetail } from "@/content/details";
import generatedExamples from "@/content/generated/examples.json";
import { loadItemDocs } from "@/content/item-docs";
import { itemDocPath } from "@/content/library";
import { libraryItems } from "@/content/generated/registry";
import type { RegistryItem } from "@/content/generated/registry";
import { buildBlockMarkdown, buildScreenMarkdown, importSnippetFor } from "@/content/markdown";
import { statusMeta } from "@/content/status";
import { installCommandFor } from "@/lib/config";
import { Badge } from "@/components/uiora/badge/badge";
import { Breadcrumb } from "@/components/uiora/breadcrumb/breadcrumb";
import { Kbd } from "@/components/uiora/kbd/kbd";
import {
  contentLocale,
  localePath,
  type Locale,
} from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { translatorFor } from "@/lib/i18n/server";

const EXAMPLE_CODE = (generatedExamples as { items: Record<string, Record<string, string>> }).items;

type LibraryKind = "block" | "screen";

function pascalCase(name: string) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function libraryMetadata(
  item: RegistryItem | undefined,
  locale: Locale,
): Metadata {
  if (!item) return {};
  const description =
    locale === "zh-CN"
      ? (item.descriptionZh ?? item.description)
      : item.description;
  return pageMetadata(locale, itemDocPath(item), {
    title: item.title,
    description,
  });
}

export async function LibraryDetail({
  item,
  kind,
  locale,
}: {
  item: RegistryItem;
  kind: LibraryKind;
  locale: Locale;
}) {
  const t = translatorFor(locale);
  const kindLabel = t(kind === "block" ? "sidebar.block" : "sidebar.screen");
  const basePath = kind === "block" ? "/blocks" : "/screens";
  const codes = EXAMPLE_CODE[item.name];
  const firstCode = codes ? (codes.Default ?? Object.values(codes)[0] ?? "") : "";
  const blockExample = blockCodeExampleFor(item.name);
  const previewCode = blockExample?.code || firstCode || `<${pascalCase(item.name)} />`;
  const strategy = item.preview?.strategy ?? (kind === "screen" ? "screen" : "isolated");
  const changeCount = getItemChangeCount(item.name);
  const related = libraryItems
    .filter((entry) => entry.kind === kind && entry.name !== item.name)
    .slice(0, 6);
  const documentation = await loadItemDocs(item);
  const docLocale = contentLocale(locale);
  const resolved = documentation[docLocale];
  const rows = resolved.props;
  const notes = resolved.a11y;
  const detail = getDetail(item.name);
  const importSnippet = importSnippetFor(item);
  const whenToUse =
    locale === "zh-CN"
      ? (item.whenToUseZh ?? item.whenToUse)
      : item.whenToUse;
  const hasSampleData = (item.sampleData ?? []).length > 0;
  const markdown =
    kind === "block"
      ? await buildBlockMarkdown(item, docLocale, resolved)
      : await buildScreenMarkdown(item, docLocale, resolved);

  const context: DocBlockContext = {
    hasWhenToUse: Boolean(whenToUse),
    hasWhenNotToUse: Boolean(detail?.whenNotToUse?.length),
    hasUsage: Boolean(importSnippet),
    hasApi: rows.length > 0,
    hasKeyboard: Boolean(detail?.keyboard?.length),
    hasAccessibility: notes.length > 0,
    hasMotion: Boolean(detail?.motion),
    hasResponsive: Boolean(detail?.responsive),
    hasPerformance: Boolean(detail?.performance),
    hasAi: Boolean(detail?.notesForAi),
  };
  const blocks = docBlocksFor(context, locale);
  const toc: TocItem[] = blocks.map((block) => ({ id: block.id, label: block.label }));
  if (item.contract) {
    toc.push({ id: "contract", label: t("docBlocks.contract") });
  }
  if (hasSampleData) {
    toc.push({ id: "sample-data", label: t("docBlocks.sampleData") });
  }
  if (changeCount > 0) {
    toc.push({ id: "history", label: t("docBlocks.history") });
  }
  if (related.length > 0) {
    toc.push({ id: "related", label: t("docBlocks.relatedItem") });
  }

  function blockBody(id: string) {
    switch (id) {
      case "preview":
        return (
          <>
            <PreviewHints preview={item.preview} frame={strategy !== "inline"} />
            <Preview
              definition={{ slug: item.name, title: item.title, demo: "Default", strategy, preview: item.preview }}
              code={previewCode}
              filename={blockExample?.filename}
              note={blockExample?.note}
            />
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
            <InstallCommand command={installCommandFor(item.name)} />
            <p className="s-small">
              首次使用请先
              <Link href={localePath(locale, "/docs#registry")}>
                登记 @uiora 并安装 foundation
              </Link>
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
                      <td>{file.type === "registry:ui" ? "组件源码" : "样式与数据"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {item.registryDependencies?.length ? (
              <p className="s-small">依赖：{item.registryDependencies.join("、")}</p>
            ) : null}
          </>
        );
      case "usage":
        return (
          <ComponentUsage
            importSnippet={importSnippet}
            usage={blockExample?.usage ?? detail?.usage}
            locale={locale}
          />
        );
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
    <DocsShell toc={toc} markdownHref={`${itemDocPath(item)}/markdown`}>
      <FallbackNotice locale={locale} />
      <div className="s-breadcrumb">
        <Breadcrumb
          ariaLabel={t("common.breadcrumb")}
          items={[
            { label: kindLabel, href: localePath(locale, basePath) },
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
          description={block.description}
          contentLocale={locale === "zh-CN" ? undefined : "zh-CN"}
        >
          {blockBody(block.id)}
        </DocSection>
      ))}

      {item.contract ? (
        <DocSection
          id="contract"
          title={t("docBlocks.contract")}
          description={t("docBlocks.contractDescription")}
          contentLocale={locale === "zh-CN" ? undefined : "zh-CN"}
        >
          <ContractDetails contract={item.contract} />
        </DocSection>
      ) : null}

      {hasSampleData ? (
        <DocSection
          id="sample-data"
          title={t("docBlocks.sampleData")}
          description={t("docBlocks.sampleDataDescription")}
        >
          <ul className="s-list">
            {item.sampleData.map((file) => (
              <li key={file}>
                <code className="s-path">{file}</code>
              </li>
            ))}
          </ul>
        </DocSection>
      ) : null}

      {changeCount > 0 ? (
        <DocSection
          id="history"
          title={t("docBlocks.history")}
          contentLocale={locale === "zh-CN" ? undefined : "zh-CN"}
        >
          <ItemHistory name={item.name} locale={locale} />
        </DocSection>
      ) : null}

      {related.length > 0 ? (
        <DocSection id="related" title={t("docBlocks.relatedItem")}>
          <div className="s-related-grid">
            {related.map((entry) => (
              <Link
                key={entry.name}
                href={localePath(locale, `${basePath}/${entry.name}`)}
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
        </DocSection>
      ) : null}
    </DocsShell>
  );
}
