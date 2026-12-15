import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsShell } from "@/components/site/docs-shell";
import { ChangeList } from "@/components/site/changelog";
import { readReleases } from "@/content/changelog";

export function generateStaticParams() {
  return readReleases().map((release) => ({ version: release.version }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ version: string }>;
}): Promise<Metadata> {
  const { version } = await params;
  return {
    title: `${version} 更新日志`,
    description: `uiora ${version} 的完整变更记录。`,
    alternates: { canonical: `/changelog/${version}` },
  };
}

export default async function ChangelogVersionPage({
  params,
}: {
  params: Promise<{ version: string }>;
}) {
  const { version } = await params;
  const releases = readReleases();
  const release = releases.find((entry) => entry.version === version);
  if (!release) notFound();

  const index = releases.findIndex((entry) => entry.version === version);
  const newer = index > 0 ? releases[index - 1] : null;
  const older = index < releases.length - 1 ? releases[index + 1] : null;

  return (
    <DocsShell>
      <p className="s-small">
        <Link href="/changelog">← 全部版本</Link>
      </p>
      <div className="s-page-head">
        <h1 className="s-h1">uiora {release.version}</h1>
        <p className="s-lede">{release.summary ?? "该版本的变更记录。"}</p>
        <p className="s-page-meta">
          <span className="s-small">{release.date}</span>
          <span className="s-small">{release.changes.length} 条变更</span>
        </p>
      </div>

      <section className="s-section">
        <ChangeList changes={release.changes} />
      </section>

      <nav aria-label="版本切换" className="s-changelog-head">
        {older ? <Link href={`/changelog/${older.version}`}>← {older.version}</Link> : <span />}
        {newer ? <Link href={`/changelog/${newer.version}`}>{newer.version} →</Link> : <span />}
      </nav>
    </DocsShell>
  );
}
