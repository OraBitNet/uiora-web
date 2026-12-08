/**
 * 同步 registry 源码
 * ---------------------------------------------------------------------------
 * 站点的组件预览、Props 页面与 /r/[name] 分发接口都直接读取 uiora 仓库的
 * registry 源码，因此开发与构建前先把它复制到本仓库的 registry/。
 * 该目录是生成物，不进版本库，源仓库始终是唯一事实来源。
 *
 *   npm run sync:registry           # 复制（默认源 ../uiaro）
 *   npm run check:sync              # 只比对，不一致时退出码 1
 *   node scripts/sync-registry.mjs --from ../work/uiaro
 *
 * 源仓库优先级：--from <path> > UIORA_REGISTRY_PATH > ../uiaro
 */
import { execFileSync } from "node:child_process";
import {
  cp,
  readFile,
  readdir,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DEST = path.join(ROOT, "registry");
const STAMP = path.join(DEST, ".sync.json");

const fromIndex = process.argv.indexOf("--from");
const fromArg = fromIndex === -1 ? null : process.argv[fromIndex + 1];
if (fromIndex !== -1 && !fromArg) {
  console.error("--from 需要一个路径参数。");
  process.exit(1);
}

const SOURCE = path.resolve(
  ROOT,
  fromArg ?? process.env.UIORA_REGISTRY_PATH ?? path.join("..", "uiaro"),
);
const SOURCE_REGISTRY = path.join(SOURCE, "registry");
const checkOnly = process.argv.includes("--check");

async function exists(target) {
  try {
    return Boolean(await stat(target));
  } catch {
    return false;
  }
}

async function walk(dir, base = dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full, base)));
      continue;
    }
    if (entry.name === ".sync.json") continue;
    files.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return files;
}

function sourceCommit() {
  try {
    return execFileSync("git", ["-C", SOURCE, "rev-parse", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

if (!(await exists(path.join(SOURCE_REGISTRY, "registry.ts")))) {
  console.error(`找不到 registry 源：${SOURCE_REGISTRY}`);
  console.error(
    "请先检出 uiora 仓库，或用 --from <path> / UIORA_REGISTRY_PATH 指定位置。",
  );
  process.exit(1);
}

const sourceFiles = (await walk(SOURCE_REGISTRY)).sort();

if (checkOnly) {
  if (!(await exists(DEST))) {
    console.error("registry/ 尚未生成，请先运行 npm run sync:registry。");
    process.exit(1);
  }

  const destFiles = (await walk(DEST)).sort();
  const missing = sourceFiles.filter((file) => !destFiles.includes(file));
  const extra = destFiles.filter((file) => !sourceFiles.includes(file));
  const changed = [];

  for (const file of sourceFiles) {
    if (!destFiles.includes(file)) continue;
    const [source, dest] = await Promise.all([
      readFile(path.join(SOURCE_REGISTRY, file)),
      readFile(path.join(DEST, file)),
    ]);
    if (!source.equals(dest)) changed.push(file);
  }

  if (missing.length || extra.length || changed.length) {
    console.error(`registry/ 与源仓库不一致（${SOURCE}）：`);
    for (const file of missing) console.error(`  缺少 ${file}`);
    for (const file of extra) console.error(`  多余 ${file}`);
    for (const file of changed) console.error(`  内容不同 ${file}`);
    process.exit(1);
  }

  console.log(`Registry 同步正常：${sourceFiles.length} 个文件与源仓库一致。`);
  process.exit(0);
}

// Copy over the existing tree first: deleting registry/ up front leaves the running
// dev server without its modules for a moment and breaks its module graph.
await cp(SOURCE_REGISTRY, DEST, { recursive: true, force: true });
for (const file of await walk(DEST)) {
  if (!sourceFiles.includes(file)) {
    await rm(path.join(DEST, file), { force: true });
  }
}
await writeFile(
  STAMP,
  `${JSON.stringify(
    {
      source: SOURCE,
      commit: sourceCommit(),
      syncedAt: new Date().toISOString(),
      files: sourceFiles.length,
    },
    null,
    2,
  )}\n`,
);

console.log(
  `Registry 已同步：${sourceFiles.length} 个文件 ← ${SOURCE_REGISTRY}`,
);
