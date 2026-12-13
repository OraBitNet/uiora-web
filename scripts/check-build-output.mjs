/**
 * 构建产物断言
 * ---------------------------------------------------------------------------
 * 构建完成后确认产物中没有旧的 registry 源码路径。当前仓库没有 Pro 条目；
 * 一旦引入 Pro，这里还应断言私有源码标记不会进入公开构建。
 *
 * 运行：npm run check:build-output（需先 npm run build）
 */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SERVER = path.join(ROOT, ".next", "server");
const problems = [];

async function exists(target) {
  try {
    return Boolean(await stat(target));
  } catch {
    return false;
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".js")) files.push(full);
  }
  return files;
}

if (!(await exists(SERVER))) {
  console.error(".next/server 不存在，请先运行 npm run build。");
  process.exit(1);
}

for (const file of await walk(SERVER)) {
  const source = await readFile(file, "utf8");
  const relative = path.relative(ROOT, file);
  if (source.includes("registry/uiora")) {
    problems.push(`${relative} 出现旧的 registry/uiora 路径`);
  }
  if (source.includes("UIORA_PRO_SOURCE_MARKER")) {
    problems.push(`${relative} 出现 Pro 源码标记`);
  }
}

if (problems.length > 0) {
  console.error(`构建产物检查失败：\n${problems.map((problem) => `  - ${problem}`).join("\n")}`);
  process.exit(1);
}

console.log("构建产物 OK：无 registry/uiora 旧路径，无 Pro 源码标记。");
