/** 站点只消费公开条目，业务示例中的登录和账单文案属于组件内容。 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { glob, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { registry } from "../content/generated/registry.ts";
import { SKILL_NAMES, skillFiles } from "../content/skill.ts";
import { REGISTRY_TEMPLATE } from "../lib/config.ts";

const retired = [
  "registry", "public/r", "public/api", "pages/api", "src/pages/api", "scripts/fetch-registry.mjs", "content/catalog.ts",
  "{proxy,middleware,drizzle.config}.*", "src/{proxy,middleware}.*", "drizzle", "deploy/postgres",
  "app/{setup,login,account,admin,auth,oauth,register,checkout,pricing,billing,downloads,pro,saved,presets}",
  "lib/{db,auth,admin,team,setup,tokens,pro,payments,billing,entitlements,downloads}",
  "lib/{db,auth,admin,team,setup,tokens,pro,payments,billing,entitlements,downloads,preset}.ts",
  "app/site/{auth,setup,presets}.css",
  "components/site/{login-form,setup-wizard,account-shell,team-manager,team-page-client,admin-users-client,security-panel,save-button,saved-list,preset-builder}.tsx",
];
for await (const file of glob(retired)) assert.fail(`站点包含已退役的路径 ${file}`);

async function filesIn(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries.filter((entry) => entry.isFile()).map((entry) =>
    path.relative(dir, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"),
  ).sort();
}

assert.deepEqual(await filesIn("app/api"), ["mcp/route.ts"], "API 只提供只读 MCP");
assert.deepEqual(SKILL_NAMES.toSorted(), ["migrate-from-shadcn", "uiora"]);
assert.deepEqual(await filesIn("app/r"), SKILL_NAMES.map((name) => `${name}-skill.json/route.ts`).sort());
assert.deepEqual(await filesIn("content/skills"), SKILL_NAMES.flatMap((name) =>
  skillFiles(name).map((file) => `${name}/${file}`),
).sort(), "Skill 发布清单与磁盘文件不一致");

const migration = "content/skills/migrate-from-shadcn";
for (const file of ["scripts/migrate-from-shadcn.mjs", "scripts/lib/shadcn-migration.mjs"]) {
  const local = await readFile(`${migration}/${file}`);
  if (existsSync("../uiora/registry/registry.ts")) {
    const upstream = await readFile(`../uiora/${file}`);
    assert(local.equals(upstream), `迁移脚本与 uiora 不一致：${file}`);
  }
}

const installed = new Set((await filesIn("components/uiora")).map((file) => `components/uiora/${file}`));
const targets = new Set(registry.flatMap((item) => item.files.map((file) => file.target)));
assert(installed.has("components/uiora/foundation.css"), "缺少 foundation.css");
for (const file of installed) assert(targets.has(file), `已安装文件缺少 registry 声明：${file}`);
for (const item of registry) {
  if (!item.files.some((file) => file.type === "registry:ui" && installed.has(file.target))) continue;
  for (const file of item.files) assert(installed.has(file.target), `${item.name} 缺少 ${file.target}`);
}

const config = JSON.parse(await readFile("components.json", "utf8"));
assert.equal(REGISTRY_TEMPLATE, "https://registry.orabit.net/r/{name}.json");
assert.deepEqual(config.registries, { "@uiora": REGISTRY_TEMPLATE });
const installNames = new Set(registry.map((item) => item.name));
const pkg = JSON.parse(await readFile("package.json", "utf8"));
const lock = JSON.parse(await readFile("package-lock.json", "utf8"));
const bannedPackage = /^(?:@better-auth\/|better-auth$|drizzle-(?:orm|kit)$|(?:@types\/)?pg$|postgres$|pgvector$|@prisma\/client$|next-auth$|stripe$|@stripe\/)/;
for (const name of [
  ...Object.keys({ ...pkg.dependencies, ...pkg.devDependencies, ...pkg.optionalDependencies }),
  ...Object.keys(lock.packages).map((file) => file.split("node_modules/").at(-1)),
]) assert(!bannedPackage.test(name), `发现已移除的依赖 ${name}`);
assert(!Object.keys(pkg.scripts).some((name) => name.startsWith("db:")), "站点包含数据库命令");

const watched = [
  "{app,lib,components/site,content,scripts}/**/*.{js,jsx,ts,tsx,mjs,md}",
  "next.config.*", "package.json", "Dockerfile", "docker-compose.yml", ".env.example", "deploy/nginx/*.conf",
  "README.md", "CLAUDE.md", ".github/workflows/*.yml",
];
const retiredMarkers = /\b(?:DATABASE_URL|BETTER_AUTH_\w+|POSTGRES_\w+|UIORA_CONFIG_DIR|EMBEDDING_(?:PROVIDER|API_KEY|BASE_URL|MODEL)|get_skill)\b|uiora_pro_|uiora-pro\b|\/r\/pro(?:\/|\b)|config\/setup\.json|better-auth|drizzle-(?:kit|orm)|pgvector|uiora-(?:config|db)\b/;
for await (const file of glob(watched, { exclude: ["scripts/check-*.mjs"] })) {
  const source = await readFile(file, "utf8");
  assert(!source.includes("@/registry"), `${file} 引用了 registry 源码`);
  assert.doesNotMatch(source, retiredMarkers, `${file} 引用了已下线的服务`);
  for (const [, name] of source.matchAll(/@uiora\/([a-z0-9-]+)/g)) {
    assert(installNames.has(name), `${file} 引用了未知安装名 ${name}`);
  }
  assert.doesNotMatch(source, /(?:localhost|127\.0\.0\.1)(?::\d+)?\/r\/|shadcn(?:@latest)? add https?:\/\/(?!ui\.orabit\.net\/r\/(?:uiora|migrate-from-shadcn)-skill\.json)/, `${file} 安装地址错误`);
}

if (existsSync("deploy/nginx/ui.orabit.net.conf")) {
  const nginx = await readFile("deploy/nginx/ui.orabit.net.conf", "utf8");
  const locations = new Map(Array.from(nginx.matchAll(/location\s+([^{}]+?)\s*\{([^{}]*)\}/g),
    ([, route, body]) => [route, body],
  ));
  const registryLocation = [...locations.keys()].find((route) => route.startsWith("~ ^/r/"));
  const webRoutes = ["/", "/_next/static/", "= /api/mcp", ...SKILL_NAMES.map((name) => `= /r/${name}-skill.json`)];
  assert.deepEqual([...locations.keys()].sort(), [registryLocation, ...webRoutes].sort(), "请核对可选 Nginx 的公开分发路径");
  assert.match(registryLocation, /\(\?!pro\(\?:\/\|\$\)\)/);
  assert.match(locations.get(registryLocation), /proxy_pass https:\/\/registry\.orabit\.net;/);
  assert.match(locations.get(registryLocation), /proxy_set_header Host registry\.orabit\.net;/);
  for (const route of webRoutes) {
    assert.match(locations.get(route), /proxy_pass http:\/\/127\.0\.0\.1:3008;/, `${route} 应指向 web`);
  }
  assert.match(locations.get("= /api/mcp"), /limit_req zone=uiora_mcp/);
  assert.match(locations.get("= /api/mcp"), /Cache-Control "no-store"/);
}
const compose = await readFile("docker-compose.yml", "utf8");
assert.deepEqual(Array.from(compose.matchAll(/^ {2}([\w-]+):/gm), (m) => m[1]), ["web"]);
assert.match(compose, /UIORA_BIND_HOST:-0\.0\.0\.0/);
assert.match(compose, /UIORA_WEB_PORT:-3008\}:3000/);
assert.doesNotMatch(compose, /healthcheck:/);
assert.doesNotMatch(compose, /^\s*volumes:/m);
assert.match(await readFile(".env.example", "utf8"), /^UIORA_BIND_HOST=0\.0\.0\.0$/m);
assert.match(await readFile(".env.example", "utf8"), /^UIORA_WEB_PORT=3008$/m);

const docsCss = await readFile("app/site/docs.css", "utf8");
const sideNav = await readFile("components/site/side-nav.tsx", "utf8");
assert.match(
  docsCss,
  /\.s-page-head-split\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)\s+max-content;/s,
  "标题动作栏必须使用固定两列布局",
);
assert.match(
  docsCss,
  /\.s-page-actions\s*\{[^}]*flex-wrap:\s*nowrap;/s,
  "标题动作按钮不能自发换行",
);
assert.match(sideNav, /fade=\{40\}/, "侧栏应保留 Arc 式 40px 边缘渐隐");
assert.match(sideNav, /aria-expanded=\{!isCollapsed\}/, "侧栏分类必须可以折叠");
assert.match(sideNav, /hidden=\{isCollapsed\}/, "折叠后的侧栏分类列表必须真正隐藏");
assert.match(
  docsCss,
  /\.s-side-scroll\s*>\s*\[data-axis\]\s*\{[^}]*display:\s*none;/s,
  "侧栏不能显示滚动条 thumb",
);
assert.doesNotMatch(sideNav, /s-side-whats-new/, "侧栏底部不能恢复更新日志横条");
assert.doesNotMatch(sideNav, /s-side-rail-bottom/, "折叠侧栏底部不能恢复更新日志入口");
assert.doesNotMatch(docsCss, /\.s-side-whats-new\b/, "侧栏底栏样式应保持删除");
assert.doesNotMatch(docsCss, /\.s-side-rail-bottom\b/, "折叠侧栏底栏样式应保持删除");

console.log(`消费端 OK：${installed.size} 个已安装文件，公开分发、部署配置和 Skill 清单通过校验。`);
