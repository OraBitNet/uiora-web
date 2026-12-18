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
  if (item?.type !== "registry:ui" || item.tier !== "free") return {};
  return {
    title: `${item.title} 更新日志`,
    description: `${item.title} 在 uiora 各版本中的变更记录。`,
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
  if (item?.type !== "registry:ui" || item.tier !== "free") notFound();

  const releases = getItemReleases(item.name);
  const total = releases.reduce((count, entry) => count + entry.changes.length, 0);

  return (
    <DocsShell>
      <p className="s-small">
        <Link href={`/components/${item.name}`}>← {item.title}</Link>
      </p>
      <div className="s-page-head">
        <h1 className="s-h1">{item.title} 更新日志</h1>
        <p className="s-lede">只列出挂在该组件上的变更，按版本从新到旧排列。</p>
        <p className="s-page-meta">
          <span className="s-small">{total} 条变更</span>
        </p>
      </div>

      {total === 0 ? (
        <section className="s-section">
          <p className="s-body">该组件还没有变更记录。下一次 registry 发布后，这里会显示它涉及的版本。</p>
        </section>
      ) : (
        releases.map((entry) => (
          <section className="s-section" key={entry.release.version} id={`v${entry.release.version}`}>
            <div className="s-changelog-head">
              <h2 className="s-h3">
                <Link href={`/changelog/${entry.release.version}`}>{entry.release.version}</Link>
              </h2>
              <span className="s-small">{entry.release.date}</span>
            </div>
            <ChangeList changes={entry.changes} showItem={false} />
          </section>
        ))
      )}
    </DocsShell>
  );
}
