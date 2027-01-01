/** 在独立进程中验证部署产物，所有请求都走真实的 Next HTTP 路由。 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:net";
import { createInterface } from "node:readline";
import { KIND_ORDER, libraryItems, registry } from "../content/generated/registry.ts";
import { itemDocPath } from "../content/library.ts";
import { SKILL_NAMES, skillFiles } from "../content/skill.ts";
import { installCommandFor, REGISTRY_TEMPLATE } from "../lib/config.ts";

const host = "127.0.0.1";
const listener = createServer();
listener.listen(0, host);
await once(listener, "listening");
const { port } = listener.address();
await new Promise((resolve) => listener.close(resolve));
const base = `http://${host}:${port}`;
const version = "2026-07-28";
const extension = "io.modelcontextprotocol/skills";
const headers = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };
let requestId = 0;

async function get(route, expected = 200) {
  const response = await fetch(base + route, { redirect: "manual", signal: AbortSignal.timeout(10_000) });
  assert.equal(response.status, expected, route);
  return response.text();
}

async function rpc(method, params = {}, expectedError) {
  const id = ++requestId;
  const meta = {
    "io.modelcontextprotocol/protocolVersion": version,
    "io.modelcontextprotocol/clientCapabilities": { extensions: { [extension]: {} } },
  };
  const requestHeaders = { ...headers, "MCP-Protocol-Version": version, "Mcp-Method": method };
  if (method === "tools/call") requestHeaders["Mcp-Name"] = params.name;
  if (method === "resources/read") requestHeaders["Mcp-Name"] = params.uri;
  const response = await fetch(`${base}/api/mcp`, {
    method: "POST",
    headers: requestHeaders,
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params: { _meta: meta, ...params } }),
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(response.status, 200, method);
  const message = await response.json();
  assert.equal(message.id, id);
  assert.equal(message.error?.code, expectedError, message.error?.message ?? method);
  if (expectedError) return;
  assert.equal(message.result.resultType, "complete");
  return message.result;
}

async function call(name, args = {}, expectError = false) {
  const result = await rpc("tools/call", { name, arguments: args });
  const text = result.content[0].text;
  assert.equal(Boolean(result.isError), expectError, text.slice(0, 160));
  return text;
}

async function checkTools() {
  const { tools } = await rpc("tools/list");
  assert.deepEqual(tools.map((tool) => tool.name).sort(), [
    "get_changelog", "get_component", "get_install_command", "list_components", "search_components",
  ]);
  assert(tools.every((tool) => tool.annotations.readOnlyHint));
  const list = tools.find((tool) => tool.name === "list_components");
  assert.deepEqual(list.inputSchema.properties.kind.enum, KIND_ORDER);
  assert(!("category" in list.inputSchema.properties));
  assert.match(await call("list_components", { category: "buttons" }, true), /kind.*search_components/);
  for (const kind of KIND_ORDER) {
    const text = await call("list_components", { kind, limit: libraryItems.length });
    const matches = libraryItems.filter((item) => item.kind === kind);
    assert.deepEqual(Array.from(text.matchAll(/^- ([\w-]+) \(/gm), (m) => m[1]), matches.map((item) => item.name));
    if (matches.length === 0) assert(text.startsWith("# 0 items"));
  }
  const search = await call("search_components", { query: "date picker" });
  assert(search.includes(installCommandFor("date-picker")));
  const samples = KIND_ORDER.map((kind) => libraryItems.find((item) => item.kind === kind)).filter(Boolean);
  for (const item of samples) {
    const text = await call("get_component", { name: item.name });
    assert.equal(text, await get(`${itemDocPath(item)}/markdown`), item.name);
  }
  const assets = registry.filter((item) => !libraryItems.includes(item));
  for (const item of assets) {
    const text = await call("get_component", { name: `@uiora/${item.name}` });
    assert(text.includes(installCommandFor(item.name)));
  }
  const names = [...samples, ...assets].map((item) => item.name);
  const install = await call("get_install_command", { names: names.map((name) => `@uiora/${name}`) });
  assert(install.includes(REGISTRY_TEMPLATE));
  assert(install.includes(installCommandFor(...names)));
  assert.doesNotMatch(install, /shadcn@latest add https?:/);
  await call("get_install_command", { names: ["foundation", "missing-item"] }, true);
  const log = await rpc("tools/call", { name: "get_changelog", arguments: {} });
  const { releases } = JSON.parse(await readFile("content/generated/changelog.json", "utf8"));
  assert.deepEqual(log.structuredContent, { releases });
  assert.deepEqual(JSON.parse(log.content[0].text), { releases });
}

async function checkSkills() {
  const { skills } = await rpc("skills/list");
  const { resources } = await rpc("resources/list");
  const uris = SKILL_NAMES.map((name) => `skill://${name}/SKILL.md`).sort();
  assert.deepEqual(skills.map((skill) => skill.uri).sort(), uris);
  assert.deepEqual(resources.map((resource) => resource.uri).sort(), uris);
  for (const skill of skills) {
    const { name, description } = skill.frontmatter;
    assert.equal(skill.uri, `skill://${name}/SKILL.md`);
    assert(description.length > 0);
    assert.deepEqual((await rpc("skills/get", { uri: skill.uri })).skill, skill);
    const bundle = JSON.parse(await get(`/r/${name}-skill.json`));
    const expected = skillFiles(name).map((file) => `skill://${name}/${file}`).sort();
    assert.deepEqual(skill.resources.map((file) => file.uri).sort(), expected);
    for (const { uri, digest, size } of skill.resources) {
      const { contents } = await rpc("resources/read", { uri });
      const path = uri.slice("skill://".length);
      const file = bundle.files.find((entry) => entry.target === `.claude/skills/${path}`);
      assert.equal(contents.length, 1);
      assert.equal(contents[0].uri, uri);
      const { text } = contents[0];
      assert.equal(text, file.content, uri);
      assert.equal(text, await get(`/skills/${path}`), uri);
      assert.equal(size, Buffer.byteLength(text));
      assert.equal(digest, `sha256:${createHash("sha256").update(text).digest("hex")}`);
      if (uri === skill.uri) {
        assert(text.startsWith("---\n"));
        assert(text.includes(`contentHash=${bundle.contentHash}`));
      }
    }
  }
  const directory = await rpc("resources/directory/read", { uri: "skill://migrate-from-shadcn/scripts" });
  assert(directory.resources.some((resource) => resource.name === "migrate-from-shadcn.mjs"));
  await rpc("skills/get", { uri: "skill://missing/SKILL.md" }, -32602);
  await rpc("resources/read", { uri: "skill://uiora/../../package.json" }, -32602);
  await rpc("resources/read", { uri: "file:///package.json" }, -32602);
  await get("/skills/uiora/missing.md", 404);
}

async function checkProtocol() {
  const legacy = await fetch(`${base}/api/mcp`, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id: 0, method: "initialize", params: { protocolVersion: "2025-06-18" } }),
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(legacy.status, 400);
  assert.equal((await legacy.json()).error.code, -32022);
  const discovery = await rpc("server/discover");
  assert.deepEqual(discovery.supportedVersions, [version]);
  assert(discovery.capabilities.tools && discovery.capabilities.resources);
  assert.equal(discovery.capabilities.extensions[extension].directoryRead, true);
  await checkTools();
  await checkSkills();
}

const server = spawn(process.execPath, ["server.js"], {
  cwd: ".next/standalone",
  env: {
    ...process.env,
    HOSTNAME: host,
    PORT: String(port),
    NEXT_TELEMETRY_DISABLED: "1",
  },
  stdio: ["ignore", "pipe", "inherit"],
  windowsHide: true,
});
const closed = once(server, "exit");
const output = createInterface({ input: server.stdout });
const timeout = setTimeout(() => server.kill(), 30_000);
try {
  // 等 Next 绑定端口后再访问，避免 Windows 把探测请求的源端口分配到同一个临时端口。
  const listening = new Promise((resolve) => {
    output.on("line", (line) => {
      console.log(line);
      if (line.includes(base)) resolve(true);
    });
  });
  assert(await Promise.race([listening, closed.then(() => false)]), "standalone 启动失败");
  clearTimeout(timeout);
  for (const route of [
    "/en",
    "/zh-CN",
    "/en/docs",
    "/zh-CN/docs",
    "/en/components",
    "/zh-CN/components",
    "/en/blocks",
    "/zh-CN/blocks",
    "/en/screens",
    "/zh-CN/screens",
    "/zh-CN/docs/ai",
    "/llms.txt",
  ]) {
    await get(route);
  }

  async function expectRedirect(route, destination) {
    const response = await fetch(`${base}${route}`, {
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });
    assert.equal(response.status, 301, route);
    assert.equal(response.headers.get("location"), destination, route);
    await response.text();
  }
  await expectRedirect("/", "/en");
  await expectRedirect("/?source=test", "/en?source=test");
  await expectRedirect("/docs?mode=manual", "/zh-CN/docs?mode=manual");
  await expectRedirect("/components/button", "/zh-CN/components/button");

  const home = await fetch(`${base}/en`, {
    redirect: "manual",
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(home.headers.get("x-content-type-options"), "nosniff");
  const homeHtml = await home.text();
  assert.match(homeHtml, /<html[^>]+lang="en"/);
  const fallback = await get("/en/docs");
  assert(fallback.includes("noindex"));
  for (const route of [
    "/en/components/missing-item",
    "/zh-CN/components/missing-item",
    "/xx",
  ]) {
    await get(route, 404);
  }
  for (const route of [
    "/setup", "/login", "/account", "/account/billing", "/admin", "/saved", "/presets/test.json",
    "/api/setup/status", "/api/auth/session", "/api/account/team", "/api/admin/users", "/api/github-stars",
    "/r/pro/button.json", "/r/not-json", "/api/checkout", "/oauth",
  ]) await get(route, 404);
  await checkProtocol();
  console.log("Standalone OK：公开入口、退役路径、MCP 工具与全部 Skill 文件通过 HTTP 验证。");
} finally {
  clearTimeout(timeout);
  output.close();
  server.kill();
  await closed;
}
