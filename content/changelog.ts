/**
 * Changelog 数据访问
 * ---------------------------------------------------------------------------
 * 唯一事实来源是 `uiaro/releases/<version>.json`，经产物链同步到
 * `content/generated/changelog.json`。页面、RSS、Markdown 与 MCP 都从这里读，
 * 避免各自维护一套解析逻辑。
 */
import { readFileSync } from "node:fs";
import path from "node:path";

export type ChangeAction = "none" | "reinstall" | "manual" | "breaking";
export type ChangeType = "added" | "fixed" | "changed" | "deps" | "breaking" | "docs";

export interface ReleaseChange {
  item: string;
  kind: string;
  tier: string;
  type: string;
  title: string;
  body?: string;
  action: ChangeAction | string;
}

export interface Release {
  version: string;
  date: string;
  summary?: string;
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

export const KIND_LABEL: Record<string, string> = {
  component: "组件",
  special: "Special",
  block: "区块",
  screen: "整屏",
};

export const TIER_LABEL: Record<string, string> = {
  free: "免费",
  pro: "Pro",
};

let cache: Release[] | null = null;

export function readReleases(): Release[] {
  if (cache) return cache;
  try {
    const raw = readFileSync(
      path.join(process.cwd(), "content", "generated", "changelog.json"),
      "utf8",
    );
    const parsed = JSON.parse(raw) as { releases?: Release[] };
    cache = [...(parsed.releases ?? [])].sort((a, b) =>
      b.version.localeCompare(a.version, undefined, { numeric: true }),
    );
  } catch {
    cache = [];
  }
  return cache;
}

export function getRelease(version: string): Release | undefined {
  return readReleases().find((release) => release.version === version);
}

/** 某个条目在所有版本里的变更，按版本从新到旧。 */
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
    lines.push(`## ${release.version} · ${release.date}`, "");
    if (release.summary) lines.push(release.summary, "");
    for (const change of release.changes) {
      lines.push(
        `- **${TYPE_LABEL[change.type] ?? change.type}** \`${change.item}\` (${KIND_LABEL[change.kind] ?? change.kind} · ${TIER_LABEL[change.tier] ?? change.tier}, ${ACTION_LABEL[change.action] ?? change.action}): ${change.title}`,
      );
      if (change.body) lines.push(`  ${change.body}`);
      if (change.action === "reinstall") {
        const scope = change.tier === "pro" ? "@uiora-pro" : "@uiora";
        lines.push(`  安装：\`npx shadcn@latest add ${scope}/${change.item}\``);
      }
    }
    lines.push("");
  }

  return lines.join("\n");
}
