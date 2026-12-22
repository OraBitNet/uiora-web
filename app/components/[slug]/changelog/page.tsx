import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsShell } from "@/components/site/docs-shell";
import { ChangeList } from "@/components/site/changelog";
import { getItemReleases } from "@/content/changelog";
import { componentItems, getRegistryItem } from "@/content/generated/registry";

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
    title: `${item.title} 更新日志`,
    description: `${item.title} 在 uiora 各次更新中的变更记录。`,
    alternates: { canonical: `/components/${item.name}/changelog` },
  };
}

export default async function ComponentChangelogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  if (item?.type !== "registry:ui") notFound();

  const releases = getItemReleases(item.name);
  const total = releases.reduce((count, entry) => count + entry.changes.length, 0);

  return (
    <DocsShell>
      <p className="s-small">
        <Link href={`/components/${item.name}`}>← {item.title}</Link>
      </p>
      <div className="s-page-head">
        <h1 className="s-h1">{item.title} 更新日志</h1>
        <p className="s-lede">只列出挂在该组件上的变更，按日期从新到旧排列。</p>
        <p className="s-page-meta">
          <span className="s-small">{total} 条变更</span>
        </p>
      </div>

      {total === 0 ? (
        <section className="s-section">
          <p className="s-body">该组件还没有变更记录。下一次 registry 发布后，这里会显示它涉及的更新。</p>
        </section>
      ) : (
        releases.map((entry) => (
          <section className="s-section" key={entry.release.id} id={`d${entry.release.id}`}>
            <div className="s-changelog-head">
              <h2 className="s-h3">
                <Link href={`/changelog/${entry.release.id}`}>{entry.release.date}</Link>
              </h2>
            </div>
            <ChangeList changes={entry.changes} showItem={false} />
          </section>
        ))
      )}
    </DocsShell>
  );
}
