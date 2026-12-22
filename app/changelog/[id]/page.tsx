import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsShell } from "@/components/site/docs-shell";
import { ChangeList } from "@/components/site/changelog";
import { readReleases } from "@/content/changelog";

export function generateStaticParams() {
  return readReleases().map((release) => ({ id: release.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `${id} 更新日志`,
    description: `uiora ${id} 的完整变更记录。`,
    alternates: { canonical: `/changelog/${id}` },
  };
}

export default async function ChangelogUpdatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const releases = readReleases();
  const release = releases.find((entry) => entry.id === id);
  if (!release) notFound();

  const index = releases.findIndex((entry) => entry.id === id);
  const newer = index > 0 ? releases[index - 1] : null;
  const older = index < releases.length - 1 ? releases[index + 1] : null;

  return (
    <DocsShell>
      <p className="s-small">
        <Link href="/changelog">← 全部更新</Link>
      </p>
      <div className="s-page-head">
        <h1 className="s-h1">uiora {release.date}</h1>
        <p className="s-lede">{release.summary ?? "该次更新的变更记录。"}</p>
        <p className="s-page-meta">
          <span className="s-small">{release.changes.length} 条变更</span>
        </p>
      </div>

      <section className="s-section">
        <ChangeList changes={release.changes} />
      </section>

      <nav aria-label="更新切换" className="s-changelog-head">
        {older ? <Link href={`/changelog/${older.id}`}>← {older.date}</Link> : <span />}
        {newer ? <Link href={`/changelog/${newer.id}`}>{newer.date} →</Link> : <span />}
      </nav>
    </DocsShell>
  );
}
