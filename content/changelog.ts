/**
 * Changelog 数据访问
 * ---------------------------------------------------------------------------
 * 唯一事实来源是 `uiora/releases/<date>.json`，经产物链同步到
 * `content/generated/changelog.json`。页面、RSS、Markdown 与 MCP 都从这里读，
 * 避免各自维护一套解析逻辑。
 */
import changelog from "@/content/generated/changelog.json";
import { KIND_LABELS } from "@/content/library";
import { installCommandFor } from "@/lib/config";

export type ChangeAction = "none" | "reinstall" | "manual" | "breaking";
export type ChangeType = "added" | "fixed" | "changed" | "deps" | "breaking" | "docs";

export interface ReleaseChange {
  item: string;
  kind: string;
  type: string;
  title: string;
  body?: string;
  action: ChangeAction | string;
  files?: string[];
}

export interface Release {
  id: string;
  date: string;
  summary?: string;
  contentHash: string | null;
  contentHashNote?: string;
  changedFiles: string[];
  changes: ReleaseChange[];
}

export const ACTION_LABEL: Record<string, string> = {
  none: "无需操作",
  reinstall: "建议重装",
  manual: "需要手工合并",
  breaking: "必须处理",
};

export const TYPE_LABEL: Record<string, string> = {
  added: "新增",
  fixed: "修复",
  changed: "变更",
  deps: "依赖",
  breaking: "不兼容",
  docs: "文档",
};

export const KIND_LABEL: Record<string, string> = { ...KIND_LABELS, platform: "分发" };

const releases: Release[] = [...changelog.releases].sort((a, b) => b.date.localeCompare(a.date));

export function readReleases(): Release[] {
  return releases;
}

export function getRelease(id: string): Release | undefined {
  return readReleases().find((release) => release.id === id);
}

/** 某个条目在所有更新里的变更，按日期从新到旧。 */
export function getItemReleases(item: string): Array<{ release: Release; changes: ReleaseChange[] }> {
  return readReleases()
    .map((release) => ({
      release,
      changes: release.changes.filter((change) => change.item === item),
    }))
    .filter((entry) => entry.changes.length > 0);
}

export function getItemChangeCount(item: string): number {
  return readReleases().reduce(
    (total, release) => total + release.changes.filter((change) => change.item === item).length,
    0,
  );
}

/** 完整 Changelog 的 Markdown 版本，供 `/changelog/markdown` 与 AI 客户端读取。 */
export function buildChangelogMarkdown(): string {
  const releases = readReleases();
  const lines = ["# uiora 更新日志", ""];

  if (releases.length === 0) {
    lines.push("还没有发布记录。", "");
    return lines.join("\n");
  }

  for (const release of releases) {
    lines.push(`## ${release.date}`, "");
    if (release.summary) lines.push(release.summary, "");
    for (const change of release.changes) {
      lines.push(
        `- **${TYPE_LABEL[change.type] ?? change.type}** \`${change.item}\` (${KIND_LABEL[change.kind] ?? change.kind}, ${ACTION_LABEL[change.action] ?? change.action}): ${change.title}`,
      );
      if (change.body) lines.push(`  ${change.body}`);
      if (change.action === "reinstall") {
        lines.push(`  安装：\`${installCommandFor(change.item)}\``);
      }
    }
    lines.push("");
  }

  return lines.join("\n");
}
