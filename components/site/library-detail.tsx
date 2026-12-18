import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { InstallCommand } from "@/components/site/code-block";
import { ComponentExamples, ComponentUsage } from "@/components/site/component-sections";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import type { TocItem } from "@/components/site/docs-shell";
import { IframePreview } from "@/components/site/iframe-preview";
import { ItemHistory } from "@/components/site/changelog";
import { Preview } from "@/components/site/preview";
import { PreviewHints } from "@/components/site/preview-hints";
import { a11y } from "@/content/a11y";
import { blockCodeExampleFor } from "@/content/block-examples";
import { getItemChangeCount } from "@/content/changelog";
import { docBlocksFor } from "@/content/doc-template";
import type { DocBlockContext } from "@/content/doc-template";
import { getDetail } from "@/content/details";
import generatedExamples from "@/content/generated/examples.json";
import { libraryItems } from "@/content/generated/registry";
import type { RegistryItem } from "@/content/generated/registry";
import { importSnippetFor } from "@/content/markdown";
import { installCommandFor } from "@/content/public-context";
import { props } from "@/content/props";
import { statusMeta } from "@/content/status";
import { registryUrl } from "@/lib/config";
import { Badge } from "@/components/uiora/badge/badge";
import { Breadcrumb } from "@/components/uiora/breadcrumb/breadcrumb";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { Kbd } from "@/components/uiora/kbd/kbd";

const EXAMPLE_CODE = (generatedExamples as { items: Record<string, Record<string, string>> }).items;

type LibraryKind = "block" | "screen";

const KIND_LABEL: Record<LibraryKind, string> = {
  block: "区块",
  screen: "整屏",
};

function pascalCase(name: string) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function libraryMetadata(item: RegistryItem | undefined, kind: LibraryKind): Metadata {
  if (!item) return {};
  return {
    title: item.title,
    description: item.descriptionZh ?? item.description,
    alternates: { canonical: `/${kind === "block" ? "blocks" : "screens"}/${item.name}` },
    openGraph: {
      title: `${item.title} · uiora`,
      description: item.descriptionZh ?? item.description,
      url: `/${kind === "block" ? "blocks" : "screens"}/${item.name}`,
    },
  };
}

export function LibraryDetail({
  item,
  kind,
}: {
  item: RegistryItem;
  kind: LibraryKind;
}) {
  const basePath = kind === "block" ? "/blocks" : "/screens";
  const codes = EXAMPLE_CODE[item.name];
  const firstCode = codes ? (codes.Default ?? Object.values(codes)[0] ?? "") : "";
  const blockExample = blockCodeExampleFor(item.name);
  const previewCode = blockExample?.code || firstCode || `<${pascalCase(item.name)} />`;
  const changeCount = getItemChangeCount(item.name);
  const related = libraryItems
    .filter((entry) => entry.kind === kind && entry.name !== item.name)
    .slice(0, 6);
  const rows = props[item.name] ?? [];
  const notes = a11y[item.name] ?? [];
  const detail = getDetail(item.name);
  const importSnippet = importSnippetFor(item);
  const isPro = item.tier === "pro";
  const whenToUse = item.whenToUseZh ?? item.whenToUse;
  const hasSampleData = (item.sampleData ?? []).length > 0;

  const context: DocBlockContext = {
    hasWhenToUse: Boolean(whenToUse),
    hasWhenNotToUse: Boolean(detail?.whenNotToUse?.length),
    hasUsage: Boolean(importSnippet),
    hasExamples: true,
    hasCode: kind === "screen" && Boolean(firstCode),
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
  if (hasSampleData) toc.push({ id: "sample-data", label: "示例数据" });
  if (changeCount > 0) toc.push({ id: "history", label: "更新历史" });
  if (related.length > 0) toc.push({ id: "related", label: "相关条目" });

  function blockBody(id: string) {
    switch (id) {
      case "preview":
        return (
          <>
            <PreviewHints preview={item.preview} frame />
            <Preview shell code={previewCode} filename={blockExample?.filename}>
              <IframePreview
                entry={item.name}
                demo="Default"
                preview={item.preview}
                title={`${item.title} 预览`}
              />
            </Preview>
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
        if (isPro) {
          return (
            <>
              <p className="s-body">预览公开；源码与安装命令需要 Pro 访问。</p>
              <p className="s-small">
                开通后使用 <code className="s-path">npx shadcn@latest add @uiora-pro/{item.name}</code>
                安装，命令只在授权环境中可用。
              </p>
              <Link className="s-page-action" href="/account/pro-access">
                获取 Pro 访问
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.75} />
              </Link>
            </>
          );
        }
        return (
          <>
            <InstallCommand command={installCommandFor(item)} />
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
            slug={item.name}
            importSnippet={importSnippet}
            code={blockExample?.usage}
            codeInPreview={kind === "block"}
          />
        );
      case "examples":
        return (
          <>
            {blockExample?.summary ? <p className="s-body">{blockExample.summary}</p> : null}
            {codes ? (
              <ComponentExamples slug={item.name} codeInPreview={kind === "block"} />
            ) : blockExample ? (
              <CodeBlock
                code={blockExample.usage}
                language="tsx"
                filename="usage.tsx"
              />
            ) : null}
            {blockExample?.note ? <p className="s-small">{blockExample.note}</p> : null}
          </>
        );
      case "code":
        return (
          <>
            {blockExample ? <p className="s-body">{blockExample.summary}</p> : null}
            <CodeBlock
              code={blockExample?.code ?? firstCode}
              language="tsx"
              filename={blockExample?.filename ?? "example.tsx"}
            />
            {blockExample?.note ? <p className="s-small">{blockExample.note}</p> : null}
          </>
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
    <DocsShell
      toc={toc}
      markdownHref={kind === "block" ? `/blocks/${item.name}/markdown` : undefined}
    >
      <div className="s-breadcrumb">
        <Breadcrumb
          ariaLabel="面包屑"
          items={[
            { label: KIND_LABEL[kind], href: basePath },
            { label: item.title },
          ]}
        />
      </div>

      <div className="s-page-head s-page-head-split">
        <div className="s-page-head-main">
          <h1 className="s-h1">{item.title}</h1>
          <p className="s-lede">{item.descriptionZh ?? item.description}</p>
          <p className="s-page-meta">
            <Badge size="sm" pill>{item.category}</Badge>
            <Badge size="sm" pill>{KIND_LABEL[kind]}</Badge>
            <Badge
              size="sm"
              pill
              tone={statusMeta(item.status).tone}
              title={statusMeta(item.status).description}
            >
              {statusMeta(item.status).label}
            </Badge>
            <Badge size="sm" pill tone={item.tier === "pro" ? "info" : "neutral"}>
              {item.tier === "pro" ? "Pro" : "免费"}
            </Badge>
          </p>
          <div className="s-page-install">
            {isPro ? (
              <p className="s-small">
                预览公开；源码与安装命令需要 Pro 访问。
                <Link href="/account/pro-access"> 获取 Pro 访问</Link>
              </p>
            ) : (
              <InstallCommand command={installCommandFor(item)} />
            )}
          </div>
        </div>
        <div className="s-page-actions">
          <Link
            className="s-page-action"
            href={isPro ? "/account/pro-access" : `${registryUrl()}/r/${item.name}.json`}
            {...(isPro ? {} : { target: "_blank", rel: "noreferrer" })}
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
          description={
            block.id === "preview"
              ? "在独立 iframe 中渲染，组件样式与脚本不会影响站点。"
              : block.description
          }
        >
          {blockBody(block.id)}
        </DocSection>
      ))}

      {hasSampleData ? (
        <DocSection id="sample-data" title="示例数据">
          <p className="s-body">安装后附带以下示例数据，保证区块首次渲染不是空白：</p>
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
        <DocSection id="history" title="更新历史">
          <ItemHistory name={item.name} />
        </DocSection>
      ) : null}

      {related.length > 0 ? (
        <DocSection id="related" title="相关条目">
          <div className="s-related-grid">
            {related.map((entry) => (
              <Link key={entry.name} href={`${basePath}/${entry.name}`} className="s-related-card">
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
