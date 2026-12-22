/**
 * 消费端约束检查
 * ---------------------------------------------------------------------------
 * 站点不再保存 registry 源码副本。本脚本把这条约束变成 CI 可执行断言：
 *   - registry/ 与 scripts/fetch-registry.mjs 不存在
 *   - 源码中不出现 @/registry 别名
 *   - components/uiora 下存在已安装的组件源码
 *   - content/generated/registry.ts 已生成
 */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const problems = [];

async function exists(target) {
  try {
    return Boolean(await stat(target));
  } catch {
    return false;
  }
}

if (await exists(path.join(ROOT, "registry"))) {
  problems.push("registry/ 仍然存在：它是旧的源码副本，必须删除。");
}
if (await exists(path.join(ROOT, "scripts", "fetch-registry.mjs"))) {
  problems.push("scripts/fetch-registry.mjs 仍然存在：站点已改为消费产物。");
}
if (!(await exists(path.join(ROOT, "content", "generated", "registry.ts")))) {
  problems.push("content/generated/registry.ts 缺失，请运行 npm run generate:registry。");
}
if (await exists(path.join(ROOT, "app", "r", "[name]", "route.ts"))) {
  problems.push("app/r/[name]/route.ts 仍然存在：registry 分发已交给 registry.orabit.net，应用内只保留 Skill 安装包路由。");
}
for (const retired of [
  "app/r/pro",
  "app/api/deploy/pro",
  "app/api/checkout",
  "app/api/webhooks/payment",
  "app/oauth",
  "lib/pro",
  "lib/payments",
  "lib/billing",
  "lib/entitlements",
  "lib/downloads",
]) {
  if (await exists(path.join(ROOT, ...retired.split("/")))) {
    problems.push(`${retired}/ 仍然存在：Pro 与收费链路必须下线。`);
  }
}
if (!(await exists(path.join(ROOT, "app", "r", "uiora-skill.json", "route.ts")))) {
  problems.push("app/r/uiora-skill.json/route.ts 缺失：uiora Skill 安装入口必须保留。");
}
if (!(await exists(path.join(ROOT, "app", "r", "migrate-from-shadcn-skill.json", "route.ts")))) {
  problems.push("app/r/migrate-from-shadcn-skill.json/route.ts 缺失：迁移 Skill 安装入口必须保留。");
}
const aiDocs = path.join(ROOT, "app", "docs", "ai", "page.tsx");
if (!(await exists(aiDocs))) {
  problems.push("app/docs/ai/page.tsx 缺失：AI 与 MCP 页面必须保留。");
} else if (!(await readFile(aiDocs, "utf8")).includes("/r/migrate-from-shadcn-skill.json")) {
  problems.push("app/docs/ai/page.tsx 缺少迁移 Skill 安装入口：迁移 Skill 必须放在 /docs/ai。");
}

const migrationSkillFiles = [
  "SKILL.md",
  "component-mapping.md",
  "style-migration.md",
  "verify.md",
  "scripts/migrate-from-shadcn.mjs",
  "scripts/lib/shadcn-migration.mjs",
];
for (const file of migrationSkillFiles) {
  if (!(await exists(path.join(ROOT, "content", "skills", "migrate-from-shadcn", file)))) {
    problems.push(`content/skills/migrate-from-shadcn/${file} 缺失：迁移 Skill 不完整。`);
  }
}

async function walk(dir, base = dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".next") continue;
      files.push(...(await walk(full, base)));
    } else if (/\.(?:ts|tsx|mjs)$/.test(entry.name)) {
      files.push(path.relative(base, full).split(path.sep).join("/"));
    }
  }
  return files;
}

const watched = ["app", "components", "content", "scripts"];
for (const dir of watched) {
  if (!(await exists(path.join(ROOT, dir)))) continue;
  for (const file of await walk(path.join(ROOT, dir), ROOT)) {
    if (file.startsWith("components/uiora/")) continue;
    if (file === "scripts/check-consumer.mjs") continue;
    const source = await readFile(path.join(ROOT, file), "utf8");
    if (source.includes("@/registry")) {
      problems.push(`${file} 仍然引用 @/registry，应改为 @/components/uiora 或 @/content/generated/registry。`);
    }
  }
}

const vendored = await exists(path.join(ROOT, "components", "uiora"))
  ? await walk(path.join(ROOT, "components", "uiora"))
  : [];
if (vendored.length < 100) {
  problems.push(`components/uiora 只有 ${vendored.length} 个文件，组件源码未完整安装。`);
}

if (problems.length > 0) {
  console.error(`消费端检查失败：\n${problems.map((problem) => `  - ${problem}`).join("\n")}`);
  process.exit(1);
}

console.log(`消费端 OK：${vendored.length} 个已安装文件，无 registry/ 源码副本。`);
