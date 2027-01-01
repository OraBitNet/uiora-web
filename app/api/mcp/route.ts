import {
  createMcpHandler,
  hostHeaderValidationResponse,
  localhostAllowedHostnames,
  McpServer,
  originValidationResponse,
} from "@modelcontextprotocol/server";
import { memorySkillFiles, SkillsExtension } from "@modelcontextprotocol/server/ext/skills";
import * as z from "zod/v4";
import { readReleases } from "@/content/changelog";
import { getRegistryItem, KIND_ORDER, libraryItems, type RegistryKind } from "@/content/generated/registry";
import { buildPublicComponentMarkdown } from "@/content/public-context";
import { readSkill, SKILL_NAMES } from "@/content/skill";
import { installCommandFor, REGISTRY_TEMPLATE, siteUrl } from "@/lib/config";
import { searchItems } from "@/lib/search/items";

export const dynamic = "force-dynamic";

function envHostname(value: string | undefined) {
  const host = value?.trim();
  if (!host) return undefined;
  try {
    return new URL(host.includes("://") ? host : `https://${host}`).hostname;
  } catch {
    return undefined;
  }
}

const allowedHosts = Array.from(new Set([
  new URL(siteUrl()).hostname,
  envHostname(process.env.VERCEL_URL),
  envHostname(process.env.VERCEL_BRANCH_URL),
  envHostname(process.env.VERCEL_PROJECT_PRODUCTION_URL),
  ...localhostAllowedHostnames(),
].filter((host): host is string => Boolean(host))));
const cacheHint = { ttlMs: 300_000, cacheScope: "public" } as const;
const annotations = { readOnlyHint: true, openWorldHint: false };
const itemName = z.string().trim().min(1).transform((value) => value.replace(/^@uiora\//, ""));

async function loadSkills() {
  const entries = await Promise.all(SKILL_NAMES.map(async (name) => {
    const { files } = await readSkill(name);
    return Array.from(files, ([file, content]) => [`${name}/${file}`, content] as const);
  }));
  return SkillsExtension.load(memorySkillFiles(Object.fromEntries(entries.flat())), {
    strict: true,
    cacheHint,
  });
}

// HTTP 服务按请求创建。生产环境只缓存成功加载的只读目录，开发时实时读取分册。
let catalog: SkillsExtension | undefined;

function textResult(text: string, isError = false) {
  return { content: [{ type: "text" as const, text }], ...(isError ? { isError } : {}) };
}

function searchComponents(query: string, limit: number) {
  const matches = searchItems(libraryItems, query, Math.min(limit, 50));
  if (matches.length === 0) {
    return textResult(`No components matched "${query}". Try a broader intent or list_components.`);
  }

  const lines = matches.map(({ item }) => {
    const deps = item.dependencies.length ? ` (deps: ${item.dependencies.join(", ")})` : "";
    return `- ${item.name} (${item.kind}) [${item.status}] — ${item.description}${deps} — install: ${installCommandFor(item.name)}`;
  });
  return textResult([
    `# ${matches.length} match${matches.length === 1 ? "" : "es"} for "${query}"`,
    "",
    ...lines,
    "",
    "Call get_component for full details.",
  ].join("\n"));
}

function listComponents(kind: RegistryKind | undefined, limit: number) {
  const items = kind ? libraryItems.filter((item) => item.kind === kind) : libraryItems;
  const top = items.slice(0, limit);
  const count = top.length < items.length ? `${top.length} of ${items.length}` : top.length;
  const lines = top.map((item) =>
    `- ${item.name} (${item.kind}, ${item.status}) — ${item.description} — install: ${installCommandFor(item.name)}`,
  );
  return textResult([
    `# ${count} item${items.length === 1 ? "" : "s"}${kind ? ` in "${kind}"` : ""}`,
    "",
    ...lines,
  ].join("\n").trimEnd());
}

function getInstallCommand(names: string[]) {
  for (const name of names) {
    if (!getRegistryItem(name)) return textResult(`Unknown component "${name}".`, true);
  }
  const lines = [
    `Set registries["@uiora"] to "${REGISTRY_TEMPLATE}" in components.json.`,
    "Install foundation once per project and import its CSS in the root layout.",
  ];
  if (!names.includes("foundation")) lines.push(installCommandFor("foundation"));
  lines.push(installCommandFor(...new Set(names)), 'import "@/components/uiora/foundation.css";');
  return textResult(lines.join("\n"));
}

async function createServer() {
  const skills = catalog ?? (await loadSkills());
  if (process.env.NODE_ENV === "production") catalog = skills;
  const server = new McpServer({ name: "uiora", version: "latest" }, {
    extensions: [skills],
    instructions: [
      "Browse by kind with list_components, search by intent with search_components and read the selected item with get_component.",
      `Before installing, register @uiora as ${REGISTRY_TEMPLATE} in components.json and install @uiora/foundation once.`,
      "Use skills/list or skills/get for skill://uiora/SKILL.md and skill://migrate-from-shadcn/SKILL.md. Read files with resources/read.",
    ].join(" "),
    cacheHints: {
      "server/discover": cacheHint,
      "tools/list": cacheHint,
      "resources/list": cacheHint,
      "resources/templates/list": cacheHint,
    },
  });

  server.registerTool("search_components", {
    description: "Search browsable uiora items by intent or keyword. Returns descriptions and installation commands.",
    annotations,
    inputSchema: z.strictObject({
      query: z.string().trim().min(1).max(512),
      limit: z.int().positive().default(8).describe("Maximum results, capped at 50."),
    }),
  }, ({ query, limit }) => searchComponents(query, limit));

  server.registerTool("list_components", {
    description: "Browse uiora items by kind in install name order. Use search_components for topics.",
    annotations,
    inputSchema: z.strictObject({
      kind: z.enum(KIND_ORDER).optional(),
      limit: z.int().positive().default(40),
    }, {
      error: (issue) => issue.code === "unrecognized_keys" && issue.keys.includes("category")
        ? "Use kind instead of category. Pass topics to search_components as query."
        : undefined,
    }),
  }, ({ kind, limit }) => listComponents(kind, limit));

  server.registerTool("get_component", {
    description: "Get Markdown for a registry item, including installation, usage, props, accessibility and integration contract when available. Accepts foundation and utilities.",
    annotations,
    inputSchema: z.strictObject({ name: itemName }),
  }, async ({ name }) => {
    const item = getRegistryItem(name);
    if (!item) return textResult(`Unknown component "${name}". Use search_components or list_components.`, true);
    return textResult(await buildPublicComponentMarkdown(item, "en"));
  });

  server.registerTool("get_install_command", {
    description: "Build a shadcn install command for one or more @uiora registry items.",
    annotations,
    inputSchema: z.strictObject({ names: z.array(itemName).min(1) }),
  }, ({ names }) => getInstallCommand(names));

  server.registerTool("get_changelog", {
    description: "Read releases newest first, including content hashes, changed files and reinstall actions.",
    annotations,
    inputSchema: z.strictObject({}),
  }, () => {
    const structuredContent = { releases: readReleases() };
    return { ...textResult(JSON.stringify(structuredContent, null, 2)), structuredContent };
  });
  return server;
}

const handler = createMcpHandler(createServer, { legacy: "reject" });

async function handle(request: Request) {
  const rejected = hostHeaderValidationResponse(request, allowedHosts)
    ?? originValidationResponse(request, allowedHosts);
  if (rejected) return rejected;
  const response = request.method === "OPTIONS"
    ? new Response(null, { status: 204 })
    : await handler.fetch(request);
  response.headers.set("Access-Control-Allow-Origin", "*");
  response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.headers.set("Access-Control-Allow-Headers", "Content-Type, MCP-Protocol-Version, Mcp-Method, Mcp-Name");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export { handle as POST, handle as OPTIONS };
