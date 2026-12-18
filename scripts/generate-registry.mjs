/**
 * 生成站点消费的 registry 元数据模块
 * ---------------------------------------------------------------------------
 * 站点不再保存 registry 源码副本：本脚本读取已发布的 registry.json 与
 * catalog.json，合并成 content/generated/registry.ts。生成物提交进仓库，
 * 组件发布后重新运行一次即可。
 *
 *   node scripts/generate-registry.mjs                     # 读 ../uiaro/public/r
 *   UIORA_REGISTRY_URL=https://registry.orabit.net node scripts/generate-registry.mjs
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const LOCAL_DIR = path.resolve(ROOT, "..", "uiaro", "public", "r");
const LOCAL_PREVIEW = path.resolve(ROOT, "..", "uiaro", "public", "preview", "index.json");
const PRO_GENERATED = path.join(ROOT, "content", "generated", "pro-registry.json");
const BASE = (process.env.UIORA_REGISTRY_URL ?? "").replace(/\/+$/, "");

async function readJson(name) {
  if (!BASE) {
    return JSON.parse(await readFile(path.join(LOCAL_DIR, name), "utf8"));
  }
  const response = await fetch(`${BASE}/r/${name}`, {
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`无法获取 ${BASE}/r/${name}：HTTP ${response.status}`);
  return response.json();
}

async function readPreviewIndex() {
  try {
    if (!BASE) {
      return JSON.parse(await readFile(LOCAL_PREVIEW, "utf8"));
    }
    const response = await fetch(`${BASE}/preview/index.json`, {
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn(
      `预览索引不可用，预览元数据回退到运行时加载：${error instanceof Error ? error.message : String(error)}`,
    );
    return { items: {} };
  }
}

const index = await readJson("registry.json");
const catalog = await readJson("catalog.json");
const changelog = await readJson("changelog.json").catch(() => ({ name: "uiora", releases: [] }));
const preview = await readPreviewIndex();
const catalogByName = new Map(catalog.items.map((item) => [item.name, item]));
const previewByName = new Map(Object.entries(preview.items ?? {}));
const previewRevision = preview.generatedAt ?? preview.version ?? "";

let pro = null;
try {
  pro = JSON.parse(await readFile(PRO_GENERATED, "utf8"));
} catch {
  console.warn("未找到 content/generated/pro-registry.json，本次只生成 free 条目。");
}

const freeItems = index.items.map((item) => {
  const meta = catalogByName.get(item.name) ?? {};
  const previewEntry = previewByName.get(item.name);
  return {
    name: item.name,
    title: item.title,
    description: item.description,
    descriptionZh: meta.descriptionZh,
    type: item.type,
    kind: item.kind ?? "component",
    tier: item.tier ?? "free",
    status: meta.status ?? item.status ?? "beta",
    category: meta.category ?? "基础",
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
    sampleData: (meta.sampleData ?? []).map((file) =>
      file.replace(/^registry\//, "components/"),
    ),
    // 预览产物信息随 registry 一起固化，详情页可在 SSR 阶段直接预载 CSS/JS。
    preview: previewEntry
      ? {
          base: "free",
          entry: previewEntry.entry,
          css: previewEntry.css ?? [],
          exportName: previewEntry.exportName,
          demo: Boolean(previewEntry.demo),
          revision: previewRevision,
        }
      : undefined,
  };
});

/** Pro 只把区块与整屏放进公开文档；Pro 组件（如 spotlight-card）不公开浏览。 */
const proItems = (pro?.items ?? [])
  .filter((item) => item.kind === "block" || item.kind === "screen")
  .map((item) => ({
    name: item.name,
    title: item.title,
    description: item.description,
    descriptionZh: item.descriptionZh ?? undefined,
    type: item.type,
    kind: item.kind,
    tier: "pro",
    status: item.status ?? "beta",
    category: item.category,
    dependencies: item.dependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
    files: (item.files ?? []).map((file) => ({
      path: file.target ?? file.path,
      target: file.target ?? file.path,
      type: file.type,
    })),
    whenToUse: item.whenToUse ?? undefined,
    whenToUseZh: item.whenToUseZh ?? undefined,
    sampleData: (item.sampleData ?? []).map((file) =>
      String(file).replace(/^registry\//, "components/"),
    ),
    contract: item.contract ?? undefined,
    preview: item.preview
      ? {
          base: "pro",
          entry: item.preview.entry,
          css: item.preview.css ?? [],
          exportName: item.preview.exportName,
          demo: Boolean(item.preview.demo),
          revision: pro?.generatedAt ?? pro?.version ?? "",
        }
      : undefined,
  }));

const allProNames = new Set((pro?.items ?? []).map((item) => item.name));
const freeNames = new Set(freeItems.map((item) => item.name));
for (const name of allProNames) {
  if (freeNames.has(name)) {
    throw new Error(`Free 与 Pro 条目重名：${name}。请先在两个 registry 中重命名。`);
  }
}

const items = [...freeItems, ...proItems];
const categories = [...new Set(items.map((item) => item.category))];

const header = `/**
 * 本文件由 scripts/generate-registry.mjs 生成，请勿手工修改。
 * 数据来源：${BASE ? BASE : "../uiaro/public"}（registry.json + catalog.json + preview/index.json）。
 */
`;

const source = `${header}
export type RegistryFileType = "registry:ui" | "registry:file" | "registry:lib";

export type RegistryKind = "component" | "special" | "block" | "screen";

export type RegistryTier = "free" | "pro";

export type RegistryStatus = "stable" | "beta" | "experimental";

export type RegistryCategory = ${categories.map((category) => JSON.stringify(category)).join(" | ")};

export interface RegistryFile {
  path: string;
  target: string;
  type: RegistryFileType;
}

export interface RegistryPreview {
  base?: "free" | "pro";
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
  tier: RegistryTier;
  status: RegistryStatus;
  category: RegistryCategory;
  dependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  whenToUse?: string;
  whenToUseZh?: string;
  sampleData: string[];
  preview?: RegistryPreview;
  contract?: string | null;
}

export const registry: RegistryItem[] = ${JSON.stringify(items, null, 2)};

export const registryVersion = ${JSON.stringify(index.version)};

export function getRegistryItem(name: string): RegistryItem | undefined {
  return registry.find((item) => item.name === name);
}

export const componentItems = registry.filter(
  (item) => item.type === "registry:ui" && item.tier === "free",
);

/** 侧栏与目录使用的全部可浏览条目，包含组件、区块与整屏。 */
export const libraryItems = registry.filter(
  (item) =>
    (item.type === "registry:ui" || item.type === "registry:block") &&
    (item.tier === "free" || item.kind === "block" || item.kind === "screen"),
);
`;

const out = path.join(ROOT, "content", "generated", "registry.ts");
await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, source);
await writeFile(
  path.join(ROOT, "content", "generated", "changelog.json"),
  `${JSON.stringify(changelog, null, 2)}\n`,
);

console.log(`Registry module generated: ${items.length} items → content/generated/registry.ts`);
