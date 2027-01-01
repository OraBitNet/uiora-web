import type { ReactNode } from "react";
import { LOCALE_CONFIG, type Locale } from "@/lib/i18n/config";
import { SideNav } from "./side-nav";
import { TableOfContents } from "./table-of-contents";

export interface TocItem {
  id: string;
  label: string;
}

export function DocsShell({
  children,
  toc,
  markdownHref,
}: {
  children: ReactNode;
  toc?: TocItem[];
  markdownHref?: string;
}) {
  const hasToc = Boolean(toc && toc.length > 0);

  return (
    <div className="s-wrap s-docs" data-toc={hasToc ? "true" : "false"}>
      <SideNav />
      <div className="s-docs-content">
        <main className="s-main" id="content">
          {children}
        </main>
        {hasToc ? <TableOfContents items={toc ?? []} markdownHref={markdownHref} /> : null}
      </div>
    </div>
  );
}

/** 详情页章节：标题带稳定锚点，滚动定位时留出吸顶栏的高度。 */
export function DocSection({
  id,
  title,
  description,
  children,
  contentLocale,
}: {
  id: string;
  title: string;
  /** 可选的章节导语，放在标题与正文之间，只说这一节讲什么。 */
  description?: string;
  children: ReactNode;
  /** 正文仍回退源文时单独标记语言，不污染已本地化的章节标题。 */
  contentLocale?: Locale;
}) {
  return (
    <section id={id} className="s-doc-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="s-doc-section-title">
        {title}
      </h2>
      {description ? <p className="s-doc-section-desc">{description}</p> : null}
      <div
        className="s-doc-section-body"
        lang={contentLocale ? LOCALE_CONFIG[contentLocale].htmlLang : undefined}
      >
        {children}
      </div>
    </section>
  );
}
