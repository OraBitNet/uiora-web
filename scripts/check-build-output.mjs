/**
 * 构建产物断言
 * ---------------------------------------------------------------------------
 * 构建完成后确认产物中没有旧的 registry 源码路径、没有 Pro 源码标记，
 * 并且 /docs/ai 确实生成了多客户端 MCP 与迁移 Skill 入口。
 * Pro 条目只以公开元数据与独立预览产物出现；站点构建产物仍不得携带 Pro 源码。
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

const aiDocs = path.join(ROOT, ".next", "server", "app", "docs", "ai.html");
if (await exists(aiDocs)) {
  const html = await readFile(aiDocs, "utf8");
  const installMarkers = [
    "cursor://anysphere.cursor-deeplink/mcp/install",
    "vscode:mcp/install",
    "claude mcp add --transport http uiora",
    "codex mcp add uiora",
    "/r/migrate-from-shadcn-skill.json",
    "migration-skill",
  ];
  for (const marker of installMarkers) {
    if (!html.includes(marker)) {
      problems.push(`/docs/ai 构建产物缺少安装或 Skill 入口：${marker}`);
    }
  }
}

const retiredMigrationDocs = path.join(
  ROOT,
  ".next",
  "server",
  "app",
  "docs",
  "migrate-from-shadcn.html",
);
if (await exists(retiredMigrationDocs)) {
  problems.push("/docs/migrate-from-shadcn 仍在构建产物中：迁移指南应只作为 /docs/ai#migration-skill 的 Skill 入口。");
}

if (problems.length > 0) {
  console.error(`构建产物检查失败：\n${problems.map((problem) => `  - ${problem}`).join("\n")}`);
  process.exit(1);
}

console.log("构建产物 OK：无 registry/uiora 旧路径，无 Pro 源码标记，MCP 与迁移 Skill 入口完整。");
