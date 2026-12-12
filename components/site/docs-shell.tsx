import type { ReactNode } from "react";
import { SideNav } from "./side-nav";
import { TableOfContents } from "./table-of-contents";

export interface TocItem {
  id: string;
  label: string;
}

export function DocsShell({
  children,
  toc,
}: {
  children: ReactNode;
  toc?: TocItem[];
}) {
  const hasToc = Boolean(toc && toc.length > 0);

  return (
    <div className="s-wrap s-docs" data-toc={hasToc ? "true" : "false"}>
      <SideNav />
      <main className="s-main" id="content">
        {children}
      </main>
      {hasToc ? <TableOfContents items={toc ?? []} /> : null}
    </div>
  );
}

/** 详情页章节：标题带稳定锚点，滚动定位时留出吸顶栏的高度。 */
export function DocSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="s-doc-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="s-doc-section-title">
        {title}
      </h2>
      <div className="s-doc-section-body">{children}</div>
    </section>
  );
}