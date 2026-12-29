import Link from "next/link";
import { getComponentPageItem, getRegistryItem, libraryItems } from "@/content/generated/registry";
import { itemDocPath } from "@/content/library";
import {
  ACTION_LABEL,
  KIND_LABEL,
  TYPE_LABEL,
  getItemReleases,
  type ReleaseChange,
} from "@/content/changelog";
import { installCommandFor, registryItemUrl } from "@/lib/config";

function ChangeItem({ name }: { name: string }) {
  const item = getRegistryItem(name);
  if (!item) return <span className="s-changelog-item-name">{name}</span>;
  const href = libraryItems.includes(item) ? itemDocPath(item) : registryItemUrl(name);
  return <Link href={href} className="s-changelog-item-name">{name}</Link>;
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
            {showItem ? <ChangeItem name={change.item} /> : null}
            <span className="s-small">
              {KIND_LABEL[change.kind] ?? change.kind}
            </span>
          </div>
          <p className="s-changelog-title">{change.title}</p>
          {change.body ? <p className="s-small">{change.body}</p> : null}
          {change.action === "reinstall" ? (
            <code className="s-changelog-command">{installCommandFor(change.item)}</code>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** 组件与 AI 有独立历史页。区块与屏幕直接展示全部记录，日期链接到对应发布。 */
export function ItemHistory({
  name,
  limit = 4,
}: {
  name: string;
  limit?: number;
}) {
  const releases = getItemReleases(name);
  const total = releases.reduce((count, entry) => count + entry.changes.length, 0);

  if (total === 0) {
    return <p className="s-body">该条目还没有变更记录。</p>;
  }

  const item = getComponentPageItem(name);
  const shown = item ? releases.slice(0, limit) : releases;
  return (
    <div className="s-stack">
      {shown.map((entry) => (
        <div key={entry.release.id} className="s-stack-tight">
          <div className="s-changelog-head">
            <h3 className="s-h3">
              <Link href={`/changelog/${entry.release.id}`}>{entry.release.date}</Link>
            </h3>
          </div>
          <ChangeList changes={entry.changes} showItem={false} />
        </div>
      ))}
      {item ? (
        <p className="s-small">
          <Link href={`${itemDocPath(item)}/changelog`}>查看全部 {total} 条变更</Link>
        </p>
      ) : null}
    </div>
  );
}
