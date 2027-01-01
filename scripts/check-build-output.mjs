/** 核对 Next 的实际路由、预渲染内容和 standalone 运行目录。 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { glob, readFile } from "node:fs/promises";
import { kindCounts, libraryItems } from "../content/generated/registry.ts";
import { itemDocPath } from "../content/library.ts";
import { readSkill, SKILL_NAMES, skillFiles } from "../content/skill.ts";
import {
  installCommandFor,
  MCP_URL,
  REGISTRY_TEMPLATE,
  REGISTRY_URL,
  registryItemUrl,
  siteUrl,
} from "../lib/config.ts";

const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));
const isVercel = process.env.VERCEL === "1";
const { routes } = await readJson(".next/prerender-manifest.json");
const appRoutes = Object.values(await readJson(".next/app-path-routes-manifest.json"));
const { redirects, rewrites } = await readJson(".next/routes-manifest.json");
const skillRoutes = SKILL_NAMES.map((name) => `/r/${name}-skill.json`);
const retired = /^\/(?:account|admin|login|setup|register|auth|oauth|checkout|billing|downloads|pricing|pro|saved|presets|docs\/migrate-from-shadcn)(?:\/|$)/;
assert.deepEqual(appRoutes.filter((route) => /^\/(api|r)(\/|$)/.test(route)).sort(),
  ["/api/mcp", ...skillRoutes].sort(), "应用 API 与分发路由不符");
for (const route of appRoutes) assert.doesNotMatch(route, retired);
const registryRewriteSource = "/r/:path((?!pro(?:/|$))[A-Za-z0-9._/-]+\\.json)";
const registryRewrite = rewrites.fallback?.find(({ source }) => source === registryRewriteSource);
assert(registryRewrite, "缺少 /r registry fallback rewrite");
assert.equal(registryRewrite.destination, `${REGISTRY_URL}/r/:path`);
assert(!rewrites.beforeFiles?.some(({ source }) => source === registryRewriteSource));
assert(!rewrites.afterFiles?.some(({ source }) => source === registryRewriteSource));
const rewriteEntries = Object.values(rewrites).flat();
for (const { source, destination } of [...redirects, ...rewriteEntries]) {
  if (
    source === "/docs/migrate-from-shadcn" &&
    destination === "/zh-CN/docs/ai#migration-skill"
  ) {
    continue;
  }
  if (source === registryRewrite.source) continue;
  assert.doesNotMatch(source, retired);
  assert.doesNotMatch(destination, retired);
  assert.doesNotMatch(source, /^\/(?:api|r)\//);
}
assert(
  redirects.some(
    ({ source, destination, statusCode }) =>
      source === "/" && destination === "/en" && statusCode === 301,
  ),
  "根地址应一步跳转到英文规范页",
);
assert(
  redirects.some(
    ({ source, destination, statusCode }) =>
      source === "/docs" &&
      destination === "/zh-CN/docs" &&
      statusCode === 301,
  ),
  "旧中文文档地址应跳到 /zh-CN",
);
assert.deepEqual((await readJson(".next/server/middleware-manifest.json")).middleware, {});
assert(!existsSync(".next/standalone/app/page.tsx"), "standalone 意外打包了站点源码");
if (isVercel) assert(!existsSync(".next/standalone"), "Vercel 目标不应生成 standalone");
for await (const file of glob([".next/server/**/*.js", ".next/static/**/*.js"])) {
  assert.doesNotMatch(await readFile(file, "utf8"), /registry\/uiora|uiora-pro\b|uiora_pro_|\/r\/pro\/|better-auth|drizzle-orm|\bget_skill\b/, file);
}

async function staticContent(route) {
  const entry = routes[route];
  assert.equal(entry?.compute, "static", `缺少静态产物 ${route}`);
  const file = route === "/" ? "/index" : route;
  const ext = entry.routeType === "page" ? "html" : "body";
  const source = await readFile(`.next/server/app${file}.${ext}`, "utf8");
  assert(source.length > 0, `${route} 内容为空`);
  assert.doesNotMatch(source, /https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\/r\/|shadcn(?:@latest)? add https?:\/\/registry\./, route);
  return source;
}

for (const page of [
  "/zh-CN/components",
  "/zh-CN/blocks",
  "/zh-CN/screens",
  "/zh-CN/docs/theming",
  "/zh-CN/docs/motion",
  "/zh-CN/docs/accessibility",
  "/zh-CN/docs/introduction",
  "/zh-CN/feed.xml",
  "/changelog/markdown",
]) {
  await staticContent(page);
}
const home = await staticContent("/zh-CN");
assert.match(home, /npx shadcn@latest add @uiora\/[a-z0-9-]+/);
assert(
  home.includes('href="/zh-CN/docs/ai"') &&
    home.includes('href="/zh-CN/docs"') &&
    home.includes('href="/zh-CN/components"'),
);
for (const [kind, label] of [
  ["component", "组件"],
  ["block", "区块"],
  ["screen", "屏幕"],
  ["ai", "AI"],
]) {
  assert(
    home.includes(`<dt>${label}</dt><dd>${kindCounts[kind]}</dd>`),
    `首页缺少 ${label} 数量 ${kindCounts[kind]}`,
  );
}
const homeEn = await staticContent("/en");
assert(homeEn.includes('<html lang="en"'));
assert(homeEn.includes('rel="canonical" href="'));
assert(
  homeEn.includes('href="/en/docs/ai"') &&
    homeEn.includes('href="/en/components"'),
);
for (const label of ["Components", "Blocks", "Screens", "AI"]) {
  assert(homeEn.includes(`<dt>${label}</dt>`), `英文首页缺少 ${label} 数量项`);
}
const componentsEn = await staticContent("/en/components");
assert(
  !/rel="canonical" href="http:\/\/localhost/.test(componentsEn),
  "canonical 不应回退到 localhost",
);
assert(
  /hreflang="zh-CN"/i.test(componentsEn) &&
    /hreflang="en"/i.test(componentsEn) &&
    /hreflang="x-default"/i.test(componentsEn),
  "已发布英文目录缺少双向语言声明",
);
const fallbackDocs = await staticContent("/en/docs");
assert(fallbackDocs.includes("noindex"), "未发布英文文档必须保持 noindex");
assert(fallbackDocs.includes('lang="zh-CN"'), "英文回退正文缺少源语言标记");
const fallbackComponent = await staticContent("/en/components/button");
for (const label of [
  "Preview",
  "When to use",
  "When not to use",
  "Installation",
  "API reference",
  "History",
  "Related components",
]) {
  assert(
    fallbackComponent.includes(label),
    `英文组件回退页缺少本地化章节标签：${label}`,
  );
}

const sitemap = await staticContent("/sitemap.xml");
assert(sitemap.includes("/en/components"), "sitemap 缺少已发布英文目录");
assert(!sitemap.includes("/en/docs<"), "sitemap 不应包含未确认的英文文档");
assert(sitemap.includes('hreflang="x-default"'), "sitemap 缺少 x-default");

const changelog = await staticContent("/zh-CN/changelog");
for (const [, link] of changelog.matchAll(/href="(\/zh-CN\/(?:components|blocks|screens|changelog)\/[a-z0-9-]+)"/g)) {
  assert(routes[link], `更新日志中的链接无效：${link}`);
}
assert((await staticContent("/zh-CN/docs")).includes(REGISTRY_TEMPLATE));
const ai = await staticContent("/zh-CN/docs/ai");
for (const marker of [
  `claude mcp add --transport http uiora ${MCP_URL}`,
  `codex mcp add uiora --url ${MCP_URL}`,
  "MCP-Protocol-Version: 2026-07-28", "server/discover", "io.modelcontextprotocol/skills",
  "skills/list", "skills/get", "resources/read", "migration-skill",
  ...SKILL_NAMES.map((name) => `skill://${name}/SKILL.md`),
  ...skillRoutes.map((route) => `npx shadcn@latest add ${siteUrl()}${route}`),
]) assert(ai.includes(marker), `/docs/ai 缺少 ${marker}`);
const cursor = ai.match(/href="cursor:\/\/anysphere\.cursor-deeplink\/mcp\/install\?name=uiora&amp;config=([^"]+)"/);
const vscode = ai.match(/href="vscode:mcp\/install\?([^"]+)"/);
assert(cursor && vscode, "缺少 Cursor 或 VS Code 安装链接");
assert.deepEqual(JSON.parse(Buffer.from(decodeURIComponent(cursor[1]), "base64").toString()), { url: MCP_URL });
assert.deepEqual(JSON.parse(decodeURIComponent(vscode[1])), { name: "uiora", type: "http", url: MCP_URL });

const index = await staticContent("/llms.txt");
const full = await staticContent("/llms-full.txt");
const small = await staticContent("/llms-small.txt");
const screenLabel = kindCounts.screen === 1 ? "screen" : "screens";
const aiLabel = kindCounts.ai === 1 ? "AI item" : "AI items";
const librarySummary = `Library: ${kindCounts.component} components · ${kindCounts.block} blocks · ${kindCounts.screen} ${screenLabel} · ${kindCounts.ai} ${aiLabel}`;
for (const text of [index, full, small]) {
  for (const expected of [MCP_URL, REGISTRY_TEMPLATE, registryItemUrl("registry"), registryItemUrl("catalog"),
    ...SKILL_NAMES.map((name) => `${siteUrl()}/skills/${name}/SKILL.md`), librarySummary]) {
    assert(text.includes(expected), `文本索引缺少 ${expected}`);
  }
}
for (const text of [full, small]) {
  assert(text.includes(`## Components (${kindCounts.component})`), "英文文本索引缺少组件数量");
  assert(text.includes(`## Blocks (${kindCounts.block})`), "英文文本索引缺少区块数量");
  assert(text.includes(`## Screens (${kindCounts.screen})`), "英文文本索引缺少屏幕数量");
  assert(text.includes(`## AI (${kindCounts.ai})`), "英文文本索引缺少 AI 数量");
}
assert(index.includes(`## 组件（${kindCounts.component}）`), "中文文本索引缺少组件数量");
assert(index.includes(`## 区块（${kindCounts.block}）`), "中文文本索引缺少区块数量");
assert(index.includes(`## 屏幕（${kindCounts.screen}）`), "中文文本索引缺少屏幕数量");
assert(index.includes(`## AI（${kindCounts.ai}）`), "中文文本索引缺少 AI 数量");
const names = libraryItems.map((item) => item.name);
assert.deepEqual(Array.from(index.matchAll(/安装: npx shadcn@latest add @uiora\/([a-z0-9-]+) ·/g), (m) => m[1]), names);
assert.deepEqual(Array.from(index.matchAll(/\[markdown\]\(([^)]+)\)/g), (m) => m[1]),
  libraryItems.map((item) => `${siteUrl()}${itemDocPath(item)}/markdown`));
assert.deepEqual(Array.from(full.matchAll(/^npx shadcn@latest add @uiora\/([a-z0-9-]+)$/gm), (m) => m[1]), names);
assert.deepEqual(Array.from(small.matchAll(/^- ([a-z0-9-]+) \(/gm), (m) => m[1]), names);
for (const item of libraryItems) {
  const route = itemDocPath(item);
  const pageRoute = `/zh-CN${route}`;
  const html = await staticContent(pageRoute);
  const markdown = await staticContent(`${route}/markdown`);
  const command = installCommandFor(item.name);
  assert(html.includes(">复制页面<"), `${pageRoute} 缺少复制页面动作`);
  assert(html.includes(">查看源码<"), `${pageRoute} 缺少查看源码动作`);
  assert(html.includes(`href="${registryItemUrl(item.name)}"`), `${pageRoute} 源码地址错误`);
  assert(html.includes(command) && markdown.includes(command), `${pageRoute} 安装命令错误`);
  assert(markdown.includes(`${siteUrl()}${route}`), `${route} Markdown 来源错误`);
  for (const [, link] of html.matchAll(/href="(\/zh-CN\/(?:components|blocks|screens)\/[a-z0-9-]+\/changelog)"/g)) {
    assert(routes[link], `${route} 的历史链接无效：${link}`);
  }
}

for (const name of SKILL_NAMES) {
  const item = JSON.parse(await staticContent(`/r/${name}-skill.json`));
  const { contentHash, files } = await readSkill(name);
  assert.equal(item.name, `${name}-skill`);
  assert.equal(item.type, "registry:file");
  assert.equal(item.contentHash, contentHash);
  assert.equal(item.files.length, files.size);
  const skillLibrarySummary = `Current library: ${kindCounts.component} components, ${kindCounts.block} blocks, ${kindCounts.screen} ${screenLabel}, and ${kindCounts.ai} ${aiLabel}.`;
  for (const [file, content] of files) {
    if (name === "uiora" && (file === "SKILL.md" || file === "components.md")) {
      assert(content.includes(skillLibrarySummary), `Skill 文件缺少分类数量：${file}`);
    }
    const path = `skills/${name}/${file}`;
    const target = `.claude/${path}`;
    const entry = item.files.find((entry) => entry.target === target);
    assert.deepEqual(entry, { path: `content/${path}`, target, type: "registry:file", content }, target);
    assert.equal(await staticContent(`/${path}`), content, path);
    assert.equal(routes[`/${path}`].initialHeaders["x-uiora-skill-hash"], contentHash);
    if (!isVercel) assert(existsSync(`.next/standalone/content/${path}`), `standalone 缺少 ${path}`);
  }
}

const mcpTrace = await readJson(".next/server/app/api/mcp/route.js.nft.json");
const tracedFiles = mcpTrace.files.map((file) => file.replaceAll("\\", "/"));
for (const name of SKILL_NAMES) {
  for (const file of skillFiles(name)) {
    const path = `content/skills/${name}/${file}`;
    assert(tracedFiles.some((entry) => entry.endsWith(path)), `MCP 函数追踪缺少 ${path}`);
  }
}

console.log(
  `构建产物 OK（${isVercel ? "Vercel" : "standalone"}）：${libraryItems.length} 个详情页和 Markdown（${kindCounts.component} 组件 / ${kindCounts.block} 区块 / ${kindCounts.screen} 屏幕 / ${kindCounts.ai} AI）、三个文本索引、MCP 配置与 ${SKILL_NAMES.length} 个 Skill 包。`,
);
