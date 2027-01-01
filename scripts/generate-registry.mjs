/**
 * 生成站点消费的 registry 元数据模块
 * ---------------------------------------------------------------------------
 * 站点不再保存 registry 源码副本：本脚本读取已发布的 registry.json 与
 * catalog.json，合并成 content/generated/registry.ts。生成物提交进仓库，
 * 组件发布后重新运行一次即可。
 *
 *   node scripts/generate-registry.mjs                     # 读 ../uiora/public/r
 *   UIORA_REGISTRY_URL=https://registry.orabit.net node scripts/generate-registry.mjs
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const LOCAL_DIR = path.resolve(ROOT, "..", "uiora", "public");
const BASE = (process.env.UIORA_REGISTRY_URL ?? "").replace(/\/+$/, "");
const CHECK = process.argv.includes("--check");

if (CHECK && !BASE && !existsSync(path.join(LOCAL_DIR, "r", "registry.json"))) {
  console.log("独立检出站点，使用已提交的 registry 和更新日志进行内容检查。");
  process.exit(0);
}

async function readJson(name) {
  if (!BASE) {
    return JSON.parse(await readFile(path.join(LOCAL_DIR, name), "utf8"));
  }
  const response = await fetch(`${BASE}/${name}`, {
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`无法获取 ${BASE}/${name}：HTTP ${response.status}`);
  return response.json();
}

const [index, catalog, changelog, preview] = await Promise.all([
  readJson("r/registry.json"),
  readJson("r/catalog.json"),
  readJson("r/changelog.json"),
  readJson("preview/index.json"),
]);
const catalogByName = new Map(catalog.items.map((item) => [item.name, item]));
const previewByName = new Map(Object.entries(preview.items ?? {}));
const previewRevision = preview.generatedAt ?? "";
const toConsumerPath = (file) => file.replace(/^registry\//, "components/");

const kindOrder = ["component", "block", "screen", "ai"];
const names = new Set();
const items = index.items.map((item) => {
  const meta = catalogByName.get(item.name);
  if (!meta || names.has(item.name)) throw new Error(`${item.name}: 条目重复或缺少目录数据`);
  names.add(item.name);
  const kind = item.kind;
  if ("tier" in item || "tier" in meta || "category" in item || "category" in meta) {
    throw new Error(`${item.name}: 公开清单只接受 kind 分类`);
  }
  if (!kindOrder.includes(kind) || meta.kind !== kind || meta.type !== item.type) {
    throw new Error(`${item.name}: registry 和 catalog 的 kind 无效或不一致`);
  }
  const previewEntry = previewByName.get(item.name);
  const browsable = item.type === "registry:ui" || item.type === "registry:block";
  if (browsable !== Boolean(previewEntry) || (previewEntry && previewEntry.kind !== kind)) {
    throw new Error(`${item.name}: 预览索引与 registry 的 kind 不一致`);
  }
  return {
    name: item.name,
    title: item.title,
    description: item.description,
    descriptionZh: meta.descriptionZh,
    type: item.type,
    kind,
    status: meta.status ?? item.status ?? "beta",
    dependencies: item.dependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
    files: (item.files ?? []).map((file) => ({
      // 站点只关心安装落点；path 与 target 统一为消费端路径，避免出现旧的 registry/ 路径。
      path: file.target,
      target: file.target,
      type: file.type,
    })),
    whenToUse: meta.whenToUse,
    whenToUseZh: meta.whenToUseZh,
    // sampleData 在产物里是仓库路径，站点展示与消费端统一使用 components/ 落点。
    sampleData: (meta.sampleData ?? []).map(toConsumerPath),
    // 预览产物信息随 registry 一起固化，详情页可在 SSR 阶段直接预载 CSS/JS。
    preview: previewEntry
      ? {
          entry: previewEntry.entry,
          css: previewEntry.css ?? [],
          exportName: previewEntry.exportName,
          demo: Boolean(previewEntry.demo),
          strategy: previewEntry.strategy ?? (item.kind === "screen" ? "screen" : item.kind === "block" ? "isolated" : "inline"),
          revision: previewRevision,
        }
      : undefined,
    contract: meta.contract
      ? {
          ...meta.contract,
          data: {
            ...meta.contract.data,
            demoFiles: (meta.contract.data?.demoFiles ?? []).map(toConsumerPath),
          },
        }
      : undefined,
  };
});

if (names.size !== catalog.items.length) throw new Error("registry 和 catalog 的条目数量不一致");
if (!Array.isArray(changelog.releases)) throw new Error("更新日志缺少 releases");
if (!previewRevision || previewByName.size !== items.filter((item) => item.preview).length) {
  throw new Error("预览索引与 registry 条目不一致");
}
items.sort((a, b) => {
  const byKind = kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind);
  if (byKind) return byKind;
  if (a.name === b.name) return 0;
  return a.name < b.name ? -1 : 1;
});

const header = `/**
 * 本文件由 scripts/generate-registry.mjs 生成，请勿手工修改。
 * 数据来源：${BASE ? BASE : "../uiora/public"}（registry.json + catalog.json + preview/index.json）。
 */
`;

const source = `${header}
import type { RegistryContract } from "@/lib/contract";

export type RegistryFileType = "registry:ui" | "registry:file" | "registry:lib";

export const KIND_ORDER = [${kindOrder.map((kind) => JSON.stringify(kind)).join(", ")}] as const;
export type RegistryKind = (typeof KIND_ORDER)[number];

export type RegistryStatus = "stable" | "beta" | "experimental";

export interface RegistryFile {
  path: string;
  target: string;
  type: RegistryFileType;
}

export type PreviewStrategy = "inline" | "isolated" | "screen";

export interface RegistryPreview {
  strategy?: PreviewStrategy;
  entry: string;
  css: string[];
  exportName: string;
  demo?: boolean;
  revision: string;
}

export interface RegistryItem {
  name: string;
  title: string;
  description: string;
  descriptionZh?: string;
  type: "registry:ui" | "registry:block" | "registry:file" | "registry:lib";
  kind: RegistryKind;
  status: RegistryStatus;
  dependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  whenToUse?: string;
  whenToUseZh?: string;
  sampleData: string[];
  preview?: RegistryPreview;
  contract?: RegistryContract;
}

export const registry: RegistryItem[] = ${JSON.stringify(items, null, 2)};

const itemsByName = new Map(registry.map((item) => [item.name, item]));

export function getRegistryItem(name: string): RegistryItem | undefined {
  return itemsByName.get(name);
}

/** 基础文件和工具库仅参与精确查询与安装。 */
export const libraryItems = registry.filter((item) =>
  item.kind === "block" ? item.type === "registry:block" : item.type === "registry:ui",
);

export const componentItems = libraryItems.filter((item) => item.kind === "component");

export const kindCounts = Object.fromEntries(
  KIND_ORDER.map((kind) => [
    kind,
    libraryItems.filter((item) => item.kind === kind).length,
  ]),
) as Record<RegistryKind, number>;

/** AI 条目沿用组件详情路径，目录和数量单独统计。 */
export const componentPageItems = libraryItems.filter(
  (item) => item.kind === "component" || item.kind === "ai",
);

export function getComponentPageItem(name: string): RegistryItem | undefined {
  return componentPageItems.find((item) => item.name === name);
}
`;

const consumerChangelog = {
  ...changelog,
  releases: changelog.releases.map((release) => ({
    ...release,
    changedFiles: (release.changedFiles ?? []).map(toConsumerPath),
    changes: (release.changes ?? []).map((change) => ({
      ...change,
      files: (change.files ?? []).map(toConsumerPath),
    })),
  })),
};
const generated = path.join(ROOT, "content", "generated");
const outputs = {
  "registry.ts": source,
  "changelog.json": `${JSON.stringify(consumerChangelog, null, 2)}\n`,
};

// 每次预览重建都会刷新缓存时间戳。核对结构和内容时忽略这一项。
function comparable(text) {
  return text.replace(/^ {6}"revision": "\d{4}-\d\d-\d\dT[\d:.]+Z"$/gm, "");
}

if (!CHECK) await mkdir(generated, { recursive: true });
for (const [file, content] of Object.entries(outputs)) {
  const target = path.join(generated, file);
  if (!CHECK) {
    await writeFile(target, content);
  } else if (comparable(await readFile(target, "utf8")) !== comparable(content)) {
    throw new Error(`${file} 与发布产物不一致，请运行 npm run generate:registry`);
  }
}

const visibleItems = items.filter((item) =>
  item.kind === "block" ? item.type === "registry:block" : item.type === "registry:ui",
);
const counts = Object.fromEntries(
  kindOrder.map((kind) => [
    kind,
    visibleItems.filter((item) => item.kind === kind).length,
  ]),
);
console.log(
  `${CHECK ? "核对" : "生成"}站点清单与更新日志完成，共 ${items.length} 个条目；可浏览 ${visibleItems.length} 个（${counts.component} 组件 / ${counts.block} 区块 / ${counts.screen} 屏幕 / ${counts.ai} AI）。`,
);
