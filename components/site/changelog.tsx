import Link from "next/link";
import { getComponentPageItem, getRegistryItem, libraryItems } from "@/content/generated/registry";
import { itemDocPath } from "@/content/library";
import {
  getItemReleases,
  type ReleaseChange,
} from "@/content/changelog";
import { installCommandFor, registryItemUrl } from "@/lib/config";
import { localePath, type Locale } from "@/lib/i18n/config";
import { translatorFor } from "@/lib/i18n/server";

const ACTION_KEYS = {
  none: "actionNone",
  reinstall: "actionReinstall",
  manual: "actionManual",
  breaking: "actionBreaking",
} as const;

const TYPE_KEYS = {
  added: "typeAdded",
  fixed: "typeFixed",
  changed: "typeChanged",
  deps: "typeDeps",
  breaking: "typeBreaking",
  docs: "typeDocs",
} as const;

function ChangeItem({ name, locale }: { name: string; locale: Locale }) {
  const item = getRegistryItem(name);
  if (!item) return <span className="s-changelog-item-name">{name}</span>;
  const href = libraryItems.includes(item)
    ? localePath(locale, itemDocPath(item))
    : registryItemUrl(name);
  return <Link href={href} className="s-changelog-item-name">{name}</Link>;
}

/** 单条变更：Changelog 与组件 History 共用，保证 action / reinstall 语义一致。 */
export function ChangeList({
  changes,
  showItem = true,
  locale,
}: {
  changes: ReleaseChange[];
  showItem?: boolean;
  locale: Locale;
}) {
  const t = translatorFor(locale);
  return (
    <ul className="s-changelog-list">
      {changes.map((change) => (
        <li className="s-changelog-item" key={`${change.item}-${change.type}-${change.title}`}>
          <div className="s-changelog-meta">
            <span className="s-changelog-tag" data-action={change.action}>
              {t(
                `changelog.${ACTION_KEYS[change.action as keyof typeof ACTION_KEYS] ?? "actionNone"}`,
              )}
            </span>
            <span className="s-changelog-type">
              {TYPE_KEYS[change.type as keyof typeof TYPE_KEYS]
                ? t(`changelog.${TYPE_KEYS[change.type as keyof typeof TYPE_KEYS]}`)
                : change.type}
            </span>
            {showItem ? <ChangeItem name={change.item} locale={locale} /> : null}
            <span className="s-small">
              {change.kind === "platform"
                ? t("changelog.kindPlatform")
                : t(`sidebar.${change.kind as "component" | "block" | "screen" | "ai"}`)}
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
  locale,
}: {
  name: string;
  limit?: number;
  locale: Locale;
}) {
  const t = translatorFor(locale);
  const releases = getItemReleases(name);
  const total = releases.reduce((count, entry) => count + entry.changes.length, 0);

  if (total === 0) {
    return <p className="s-body">{t("changelog.noHistory")}</p>;
  }

  const item = getComponentPageItem(name);
  const shown = item ? releases.slice(0, limit) : releases;
  return (
    <div className="s-stack">
      {shown.map((entry) => (
        <div key={entry.release.id} className="s-stack-tight">
          <div className="s-changelog-head">
            <h3 className="s-h3">
              <Link href={localePath(locale, `/changelog/${entry.release.id}`)}>
                {entry.release.date}
              </Link>
            </h3>
          </div>
          <ChangeList changes={entry.changes} showItem={false} locale={locale} />
        </div>
      ))}
      {item ? (
        <p className="s-small">
          <Link href={localePath(locale, `${itemDocPath(item)}/changelog`)}>
            {t("changelog.viewAll", { count: total })}
          </Link>
        </p>
      ) : null}
    </div>
  );
}
