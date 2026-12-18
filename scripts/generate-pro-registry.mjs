/**
 * 生成 Pro 条目的公开元数据
 * ---------------------------------------------------------------------------
 * 只读取 uiora-pro 的预览产物 `dist/preview/pro-registry.json`，绝不读取私有
 * 仓库源码。产物写到 content/generated/pro-registry.json，供 generate-registry
 * 与站点构建使用；没有本地 Pro 产物时沿用已提交的生成物。
 *
 *   npm run generate:pro-registry
 *   UIORA_PRO_PREVIEW_DIR=/path/to/dist/preview npm run generate:pro-registry
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const PREVIEW_DIR =
  process.env.UIORA_PRO_PREVIEW_DIR ??
  path.resolve(ROOT, "..", "uiora-pro", "dist", "preview");
const SOURCE = path.join(PREVIEW_DIR, "pro-registry.json");
const OUT = path.join(ROOT, "content", "generated", "pro-registry.json");

async function exists(file) {
  try {
    return Boolean(await readFile(file));
  } catch {
    return false;
  }
}

function publicFile(file) {
  const target = typeof file?.target === "string" ? file.target : file?.path;
  if (typeof target !== "string" || target.trim() === "") return null;
  return {
    path: target,
    target,
    type: file.type,
  };
}

function publicItem(item) {
  return {
    name: item.name,
    title: item.title,
    description: item.description,
    descriptionZh: item.descriptionZh ?? null,
    type: item.type,
    kind: item.kind ?? "component",
    tier: "pro",
    status: item.status ?? "beta",
    category: item.category,
    dependencies: item.dependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
    files: (item.files ?? []).map(publicFile).filter(Boolean),
    sampleData: (item.sampleData ?? []).map((file) =>
      String(file).replace(/^registry\//, "components/"),
    ),
    contract: item.contract ?? null,
    whenToUse: item.whenToUse ?? null,
    whenToUseZh: item.whenToUseZh ?? null,
    preview: item.preview
      ? {
          base: "pro",
          entry: item.preview.entry,
          css: item.preview.css ?? [],
          exportName: item.preview.exportName,
          demo: Boolean(item.preview.demo),
        }
      : null,
  };
}

let payload;
try {
  const source = JSON.parse(await readFile(SOURCE, "utf8"));
  payload = {
    name: "uiora-pro",
    version: source.version ?? "",
    generatedAt: source.generatedAt ?? "",
    items: (source.items ?? []).map(publicItem),
  };
  console.log(`Pro 元数据已读取：${payload.items.length} 个条目 ← ${SOURCE}`);
} catch {
  if (await exists(OUT)) {
    console.warn(
      `未找到 ${SOURCE}，沿用已提交的 content/generated/pro-registry.json。`,
    );
    process.exit(0);
  }
  console.warn(
    `未找到 ${SOURCE}，写入空的 Pro 元数据。请在发布 Pro 产物后重新运行本命令。`,
  );
  payload = { name: "uiora-pro", version: "", generatedAt: "", items: [] };
}

await mkdir(path.dirname(OUT), { recursive: true });
await writeFile(OUT, `${JSON.stringify(payload, null, 2)}\n`);
console.log(`Pro 元数据生成：${payload.items.length} 个条目 → content/generated/pro-registry.json`);
