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

const index = await readJson("registry.json");
const catalog = await readJson("catalog.json");
const changelog = await readJson("changelog.json").catch(() => ({ name: "uiora", releases: [] }));
const catalogByName = new Map(catalog.items.map((item) => [item.name, item]));

const items = index.items.map((item) => {
  const meta = catalogByName.get(item.name) ?? {};
  return {
    name: item.name,
    title: item.title,
    description: item.description,
    descriptionZh: meta.descriptionZh,
    type: item.type,
    kind: item.kind ?? "component",
    tier: item.tier ?? "free",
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
  };
});

const categories = [...new Set(items.map((item) => item.category))];

const header = `/**
 * 本文件由 scripts/generate-registry.mjs 生成，请勿手工修改。
 * 数据来源：${BASE ? `${BASE}/r` : "../uiaro/public/r"}（registry.json + catalog.json）。
 */
`;

const source = `${header}
export type RegistryFileType = "registry:ui" | "registry:file" | "registry:lib";

export type RegistryKind = "component" | "special" | "block" | "screen";

export type RegistryTier = "free" | "pro";

export type RegistryCategory = ${categories.map((category) => JSON.stringify(category)).join(" | ")};

export interface RegistryFile {
  path: string;
  target: string;
  type: RegistryFileType;
}

export interface RegistryItem {
  name: string;
  title: string;
  description: string;
  descriptionZh?: string;
  type: "registry:ui" | "registry:block" | "registry:file" | "registry:lib";
  kind: RegistryKind;
  tier: RegistryTier;
  category: RegistryCategory;
  dependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  whenToUse?: string;
  whenToUseZh?: string;
  sampleData: string[];
}

export const registry: RegistryItem[] = ${JSON.stringify(items, null, 2)};

export function getRegistryItem(name: string): RegistryItem | undefined {
  return registry.find((item) => item.name === name);
}

export const componentItems = registry.filter(
  (item) => item.type === "registry:ui",
);

/** 侧栏与目录使用的全部可浏览条目，包含组件、区块与整屏。 */
export const libraryItems = registry.filter(
  (item) => item.type === "registry:ui" || item.type === "registry:block",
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
