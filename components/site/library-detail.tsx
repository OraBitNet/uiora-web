import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { InstallCommand } from "@/components/site/code-block";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import type { TocItem } from "@/components/site/docs-shell";
import { IframePreview } from "@/components/site/iframe-preview";
import { ItemHistory } from "@/components/site/changelog";
import { Preview } from "@/components/site/preview";
import { getItemChangeCount } from "@/content/changelog";
import { libraryItems } from "@/content/generated/registry";
import type { RegistryItem } from "@/content/generated/registry";
import { registryUrl } from "@/lib/config";
import { Badge } from "@/components/uiora/badge/badge";
import { Breadcrumb } from "@/components/uiora/breadcrumb/breadcrumb";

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
  const previewCode = `<${pascalCase(item.name)} />`;
  const changeCount = getItemChangeCount(item.name);
  const related = libraryItems
    .filter((entry) => entry.kind === kind && entry.name !== item.name)
    .slice(0, 6);
  const toc: TocItem[] = [
    { id: "preview", label: "预览" },
    { id: "installation", label: "安装" },
  ];
  if ((item.sampleData ?? []).length > 0) toc.push({ id: "sample-data", label: "示例数据" });
  if (changeCount > 0) toc.push({ id: "history", label: "更新历史" });
  if (related.length > 0) toc.push({ id: "related", label: "相关条目" });

  return (
    <DocsShell toc={toc}>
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
            <Badge size="sm" pill tone={item.tier === "pro" ? "info" : "neutral"}>
              {item.tier === "pro" ? "Pro" : "免费"}
            </Badge>
          </p>
          <div className="s-page-install">
            <InstallCommand command={`npx shadcn@latest add @uiora/${item.name}`} />
          </div>
        </div>
        <div className="s-page-actions">
          <Link
            className="s-page-action"
            href={`${registryUrl()}/r/${item.name}.json`}
            target="_blank"
            rel="noreferrer"
          >
            查看源码
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      <DocSection
        id="preview"
        title="预览"
        description="在独立 iframe 中渲染，组件样式与脚本不会影响站点。"
      >
        <Preview shell code={previewCode}>
          <IframePreview entry={item.name} demo="Default" title={`${item.title} 预览`} />
        </Preview>
      </DocSection>

      <DocSection id="installation" title="安装">
        <InstallCommand command={`npx shadcn@latest add @uiora/${item.name}`} />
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
          <p className="s-small">
            依赖：{item.registryDependencies.join("、")}
          </p>
        ) : null}
      </DocSection>

      {(item.sampleData ?? []).length > 0 ? (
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
