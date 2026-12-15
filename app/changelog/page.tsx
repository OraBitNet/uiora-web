import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell } from "@/components/site/docs-shell";
import { ChangeList } from "@/components/site/changelog";
import { readReleases } from "@/content/changelog";

export const metadata: Metadata = {
  title: "更新日志",
  description: "uiora 每个版本的变更记录：新增、修复、行为变化与需要重装的条目。",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
  const releases = readReleases();

  return (
    <DocsShell>
      <div className="s-page-head s-page-head-split">
        <div className="s-page-head-main">
          <h1 className="s-h1">更新日志</h1>
          <p className="s-lede">
            每次变更都挂在具体条目上，并标注它是否影响已经安装的代码。
            需要重装的条目可以直接复制安装命令。
          </p>
        </div>
        <div className="s-page-actions">
          <Link className="s-page-action" href="/changelog/markdown">
            Markdown
          </Link>
          <Link className="s-page-action" href="/feed.xml">
            RSS
          </Link>
        </div>
      </div>

      {releases.length === 0 ? (
        <section className="s-section">
          <p className="s-body">
            还没有发布记录。下一次 registry 发布后，这里会显示按版本分组的变更。
          </p>
        </section>
      ) : (
        releases.map((release) => (
          <section className="s-section" key={release.version} id={`v${release.version}`}>
            <div className="s-changelog-head">
              <h2 className="s-h3">
                <Link href={`/changelog/${release.version}`}>{release.version}</Link>
              </h2>
              <span className="s-small">{release.date}</span>
              <span className="s-small">{release.changes.length} 条变更</span>
            </div>
            {release.summary ? <p className="s-body">{release.summary}</p> : null}
            <ChangeList changes={release.changes} />
          </section>
        ))
      )}
    </DocsShell>
  );
}
