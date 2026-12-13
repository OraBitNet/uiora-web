import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { DocsShell } from "@/components/site/docs-shell";

export const metadata: Metadata = {
  title: "更新日志",
  description: "uiora 每个版本的变更记录：新增、修复、行为变化与需要重装的条目。",
  alternates: { canonical: "/changelog" },
};

interface ReleaseChange {
  item: string;
  kind: string;
  tier: string;
  type: string;
  title: string;
  body?: string;
  action: string;
}

interface Release {
  version: string;
  date: string;
  summary?: string;
  changes: ReleaseChange[];
}

const ACTION_LABEL: Record<string, string> = {
  none: "无需操作",
  reinstall: "建议重装",
  manual: "需要手工合并",
  breaking: "必须处理",
};

const TYPE_LABEL: Record<string, string> = {
  added: "新增",
  fixed: "修复",
  changed: "变更",
  deps: "依赖",
  breaking: "不兼容",
  docs: "文档",
};

function readReleases(): Release[] {
  try {
    const raw = readFileSync(
      path.join(process.cwd(), "content", "generated", "changelog.json"),
      "utf8",
    );
    const parsed = JSON.parse(raw) as { releases?: Release[] };
    return parsed.releases ?? [];
  } catch {
    return [];
  }
}

export default function ChangelogPage() {
  const releases = readReleases();

  return (
    <DocsShell>
      <div className="s-page-head">
        <h1 className="s-h1">更新日志</h1>
        <p className="s-lede">
          每次变更都挂在具体条目上，并标注它是否影响已经安装的代码。
          需要重装的条目可以直接复制安装命令。
        </p>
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
              <h2 className="s-h3">{release.version}</h2>
              <span className="s-small">{release.date}</span>
            </div>
            {release.summary ? <p className="s-body">{release.summary}</p> : null}
            <ul className="s-changelog-list">
              {release.changes.map((change) => (
                <li className="s-changelog-item" key={`${change.item}-${change.title}`}>
                  <div className="s-changelog-meta">
                    <span className="s-changelog-tag" data-action={change.action}>
                      {ACTION_LABEL[change.action] ?? change.action}
                    </span>
                    <span className="s-changelog-type">
                      {TYPE_LABEL[change.type] ?? change.type}
                    </span>
                    <Link href={`/components/${change.item}`} className="s-changelog-item-name">
                      {change.item}
                    </Link>
                    <span className="s-small">{change.kind} · {change.tier}</span>
                  </div>
                  <p className="s-changelog-title">{change.title}</p>
                  {change.body ? <p className="s-small">{change.body}</p> : null}
                  {change.action === "reinstall" ? (
                    <code className="s-changelog-command">
                      npx shadcn@latest add @uiora/{change.item}
                    </code>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </DocsShell>
  );
}
