import Link from "next/link";
import {
  ACTION_LABEL,
  KIND_LABEL,
  TIER_LABEL,
  TYPE_LABEL,
  getItemReleases,
  type ReleaseChange,
} from "@/content/changelog";

export function installCommand(change: ReleaseChange): string {
  const scope = change.tier === "pro" ? "@uiora-pro" : "@uiora";
  return `npx shadcn@latest add ${scope}/${change.item}`;
}

/** 组件与 special 落在 /components，block / screen 落在 /blocks。 */
function itemHref(change: ReleaseChange): string {
  return change.kind === "block" || change.kind === "screen"
    ? `/blocks/${change.item}`
    : `/components/${change.item}`;
}

/** 单条变更：Changelog 与组件 History 共用，保证 action / reinstall 语义一致。 */
export function ChangeList({
  changes,
  showItem = true,
}: {
  changes: ReleaseChange[];
  showItem?: boolean;
}) {
  return (
    <ul className="s-changelog-list">
      {changes.map((change) => (
        <li className="s-changelog-item" key={`${change.item}-${change.type}-${change.title}`}>
          <div className="s-changelog-meta">
            <span className="s-changelog-tag" data-action={change.action}>
              {ACTION_LABEL[change.action] ?? change.action}
            </span>
            <span className="s-changelog-type">{TYPE_LABEL[change.type] ?? change.type}</span>
            {showItem ? (
              <Link href={itemHref(change)} className="s-changelog-item-name">
                {change.item}
              </Link>
            ) : null}
            <span className="s-small">
              {KIND_LABEL[change.kind] ?? change.kind} · {TIER_LABEL[change.tier] ?? change.tier}
            </span>
          </div>
          <p className="s-changelog-title">{change.title}</p>
          {change.body ? <p className="s-small">{change.body}</p> : null}
          {change.action === "reinstall" ? (
            <code className="s-changelog-command">{installCommand(change)}</code>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * 组件 / 区块页的 History 区块内容：按版本倒序显示该条目最近的变更，
 * 完整记录链接到 `/components/<name>/changelog`（区块页复用同一个组件）。
 */
export function ItemHistory({
  name,
  limit = 4,
  basePath = "/components",
}: {
  name: string;
  limit?: number;
  basePath?: string;
}) {
  const releases = getItemReleases(name);
  const total = releases.reduce((count, entry) => count + entry.changes.length, 0);

  if (total === 0) {
    return <p className="s-body">该条目还没有变更记录。</p>;
  }

  const shown = releases.slice(0, limit);
  return (
    <div className="s-stack">
      {shown.map((entry) => (
        <div key={entry.release.version} className="s-stack-tight">
          <div className="s-changelog-head">
            <h3 className="s-h3">{entry.release.version}</h3>
            <span className="s-small">{entry.release.date}</span>
          </div>
          <ChangeList changes={entry.changes} showItem={false} />
        </div>
      ))}
      <p className="s-small">
        <Link href={`${basePath}/${name}/changelog`}>查看全部 {total} 条变更</Link>
      </p>
    </div>
  );
}
