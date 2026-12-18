import { readFile } from "node:fs/promises";
import path from "node:path";
import { and, desc, eq } from "drizzle-orm";
import { buildComponentMarkdown, buildProMetadataMarkdown } from "@/content/markdown";
import { getRegistryItem, registry } from "@/content/generated/registry";
import {
  getSkillMeta,
  isSkillAsset,
  isSkillFile,
  isSkillName,
  readSkillAsset,
  readSkillFile,
  withSkillMeta,
} from "@/content/skill";
import { getDb } from "@/lib/db";
import { deliveryLog, item as itemTable, itemFile, itemVersion } from "@/lib/db/schema";
import { hasProAccess } from "@/lib/entitlements/access";
import { resolveMcpIdentity, SITE_URL, type McpIdentity } from "@/lib/mcp/oauth";
import { formatProContractMarkdown } from "@/lib/pro/contract";
import { searchFreeItems } from "@/lib/search/free";
import { searchProItems } from "@/lib/search/index";
import { rankByKeyword, type RankedItem, type SearchableItem } from "@/lib/search/rank";

export const dynamic = "force-dynamic";

const SERVER_INFO = { name: "uiora", version: "1.0.0" };
const PROTOCOL_VERSION = "2025-06-18";
const REGISTRY_URL = "https://registry.orabit.net";

const CORS_HEADERS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, GET, OPTIONS",
  "access-control-allow-headers":
    "Content-Type, Authorization, Mcp-Session-Id, MCP-Protocol-Version",
  "access-control-expose-headers": "Mcp-Session-Id",
};

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number;
  method: string;
  params?: unknown;
}

function jsonResponse(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json", ...CORS_HEADERS },
  });
}

function rpcResult(id: string | number, result: unknown) {
  return { jsonrpc: "2.0" as const, id, result };
}

function rpcError(id: string | number | null, code: number, message: string, data?: unknown) {
  return { jsonrpc: "2.0" as const, id, error: { code, message, ...(data ? { data } : {}) } };
}

function textResult(text: string, isError = false) {
  return {
    content: [{ type: "text" as const, text }],
    ...(isError ? { isError: true } : {}),
  };
}

function installCommandFor(item: { name: string; tier?: string }) {
  return item.tier === "pro"
    ? `npx shadcn@latest add @uiora-pro/${item.name}`
    : `npx shadcn@latest add @uiora/${item.name}`;
}

const TOOLS = [
  {
    name: "search_components",
    description:
      "Find uiora components by intent or keyword, e.g. 'confirm a destructive action' or 'date picker'. Returns matching component names with one-line descriptions and install commands.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "What you want to build or the job to do." },
        limit: { type: "number", description: "Max results (default 8, max 50)." },
      },
      required: ["query"],
    },
  },
  {
    name: "list_components",
    description:
      "List uiora components, optionally filtered by category (e.g. '按钮' or 'button'). Use to browse by kind.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", description: "Optional category to filter by." },
        limit: { type: "number", description: "Max results (default 40)." },
      },
    },
  },
  {
    name: "get_component",
    description:
      "Get full details for one component: description, when to use and when not to, install, files, usage, props, accessibility, keyboard, motion, responsive, performance, and notes for AI. Pro items also include status, tier, and the integration contract. Returns Markdown.",
    inputSchema: {
      type: "object",
      properties: { name: { type: "string", description: "Component id, e.g. 'button'." } },
      required: ["name"],
    },
  },
  {
    name: "get_install_command",
    description: "Build one shadcn install command for several uiora components.",
    inputSchema: {
      type: "object",
      properties: {
        names: {
          type: "array",
          items: { type: "string" },
          description: "Component ids to install, e.g. ['dialog','switch'].",
        },
      },
      required: ["names"],
    },
  },
  {
    name: "get_skill",
    description:
      "Read a uiora skill file. skill defaults to 'uiora'. uiora files: SKILL.md (entry point), INSTRUCTIONS.md, checklist.md, components.md, design.md, motion.md, accessibility.md, responsive.md, copy.md, pro.md. migrate-from-shadcn files: SKILL.md, component-mapping.md, style-migration.md, verify.md. If the skill is already installed locally, read the local file first and only call this tool when it is missing or may be stale. Every response starts with the skill version and contentHash.",
    inputSchema: {
      type: "object",
      properties: {
        file: { type: "string", description: "Skill file name, defaults to SKILL.md." },
        skill: {
          type: "string",
          enum: ["uiora", "migrate-from-shadcn"],
          description: "Skill name, defaults to uiora.",
        },
      },
    },
  },
  {
    name: "get_changelog",
    description:
      "Read structured uiora release notes. Without a version, returns { releases }. With a version, returns { version, contentHash, changedFiles, summary, date, changes }; changes flags items that need reinstalling.",
    inputSchema: {
      type: "object",
      properties: {
        version: { type: "string", description: "Release version, e.g. '0.1.0'. Omit for all." },
      },
    },
  },
];

async function searchComponents(args: Record<string, unknown>, identity: McpIdentity | null) {
  const query = String(args.query ?? "").trim();
  const limit = Math.max(1, Math.min(Number(args.limit ?? 8) || 8, 50));
  const freeItems = registry.filter((item) => item.tier === "free");

  let free: RankedItem<SearchableItem>[];
  try {
    free = await searchFreeItems(freeItems, query, limit);
  } catch {
    // 远程 embedding 不可用时退回关键词，搜索本身不能把 MCP 工具打挂。
    free = rankByKeyword(freeItems, query, limit);
  }

  let pro: RankedItem<SearchableItem>[] = [];
  if (identity) {
    const allowed = await hasProAccess(identity.userId).catch(() => false);
    if (allowed) {
      pro = await searchProItems(query, limit).catch(() => []);
    }
  }

  const seen = new Set<string>();
  const top = [...free, ...pro]
    .sort((left, right) => right.score - left.score)
    .filter((entry) => {
      if (seen.has(entry.item.name)) return false;
      seen.add(entry.item.name);
      return true;
    })
    .slice(0, limit);

  if (top.length === 0) {
    return textResult(`No components matched "${query}". Try a broader intent or list_components.`);
  }

  const lines = top.map(({ item }) => {
    const tier = item.tier === "pro" ? " [Pro]" : "";
    const deps = item.dependencies?.length ? ` (deps: ${item.dependencies.join(", ")})` : "";
    return `- ${item.name}${tier} [${item.status ?? "beta"}] — ${item.description}${deps} — install: ${installCommandFor(item)}`;
  });
  return textResult(
    [
      `# ${top.length} match${top.length === 1 ? "" : "es"} for "${query}"`,
      "",
      ...lines,
      "",
      "Call get_component for full details. Install with the command shown on each line.",
      ...(top.some(({ item }) => item.tier === "pro")
        ? ["Pro items install from the @uiora-pro registry and require a Pro plan."]
        : []),
    ].join("\n"),
  );
}

function listComponents(args: Record<string, unknown>) {
  const category = String(args.category ?? "").toLowerCase().trim();
  const limit = Math.max(1, Math.min(Number(args.limit ?? 40) || 40, 200));

  const items = category
    ? registry.filter((item) => item.category.toLowerCase().includes(category))
    : registry;
  const top = items.slice(0, limit);

  const lines = top.map(
    (item) =>
      `- ${item.name} (${item.category}, ${item.status}, ${item.tier}) — ${item.description} — install: ${installCommandFor(item)}`,
  );
  return textResult(
    [
      `# ${top.length}${items.length > top.length ? ` of ${items.length}` : ""} component${
        top.length === 1 ? "" : "s"
      }${category ? ` in "${category}"` : ""}`,
      "",
      ...lines,
      "",
      "Call get_component for full details.",
    ].join("\n"),
  );
}

class ProAuthRequiredError extends Error {
  constructor() {
    super("Authentication required for Pro content.");
  }
}

async function findProItem(name: string) {
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(itemTable)
      .where(and(eq(itemTable.name, name), eq(itemTable.tier, "pro")))
      .limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

async function buildProComponentMarkdown(name: string, identity: McpIdentity) {
  const db = getDb();
  const rows = await db
    .select()
    .from(itemTable)
    .where(and(eq(itemTable.name, name), eq(itemTable.tier, "pro")))
    .limit(1);
  const current = rows[0];
  if (!current) return textResult(`Unknown Pro component "${name}".`, true);

  if (!(await hasProAccess(identity.userId))) {
    return textResult(`Pro plan required for "${name}".`, true);
  }

  const versions = await db
    .select()
    .from(itemVersion)
    .where(eq(itemVersion.itemId, current.id))
    .orderBy(desc(itemVersion.publishedAt))
    .limit(1);
  const version = versions[0];
  if (!version) return textResult(`No published version for "${name}".`, true);

  const files = await db
    .select()
    .from(itemFile)
    .where(eq(itemFile.itemVersionId, version.id));

  await db.insert(deliveryLog).values({
    userId: identity.userId,
    itemName: current.name,
    version: version.version,
  });

  return textResult(
    [
      `# ${current.title}`,
      "",
      current.description,
      "",
      `Status: ${current.status} · Tier: pro`,
      "",
      "## Install",
      "",
      "```bash",
      `npx shadcn@latest add @uiora-pro/${current.name}`,
      "```",
      "",
      "Set UIORA_PRO_TOKEN and configure the @uiora-pro registry in components.json first.",
      "",
      `Version: ${version.version}`,
      "",
      formatProContractMarkdown(current.contract ?? null),
      "",
      "## Files",
      "",
      ...files.flatMap((file) => [
        `### ${file.target}`,
        "",
        "```tsx",
        file.content,
        "```",
        "",
      ]),
    ].join("\n"),
  );
}

async function getComponent(args: Record<string, unknown>, identity: McpIdentity | null) {
  const name = String(args.name ?? "").replace(/^@uiora(?:-pro)?\//, "");
  const item = getRegistryItem(name);
  if (item?.tier === "free") {
    return textResult(buildComponentMarkdown(item, "en"));
  }

  if (item?.tier === "pro") {
    const pro = await findProItem(name);
    if (!pro) return textResult(buildProMetadataMarkdown(item, "en"));
    if (!identity) throw new ProAuthRequiredError();
    return buildProComponentMarkdown(name, identity);
  }

  const pro = await findProItem(name);
  if (pro) {
    if (!identity) throw new ProAuthRequiredError();
    return buildProComponentMarkdown(name, identity);
  }

  return textResult(`Unknown component "${name}". Use search_components or list_components.`, true);
}

async function getInstallCommand(
  args: Record<string, unknown>,
  identity: McpIdentity | null,
) {
  const names = Array.isArray(args.names)
    ? args.names.map((value) => String(value).replace(/^@uiora(?:-pro)?\//, "")).filter(Boolean)
    : typeof args.name === "string"
      ? [String(args.name).replace(/^@uiora(?:-pro)?\//, "")]
      : [];
  if (names.length === 0) {
    return textResult("Provide one or more component names, e.g. names: ['dialog','switch'].", true);
  }

  const freeNames: string[] = [];
  const proNames: string[] = [];
  for (const name of names) {
    const item = getRegistryItem(name);
    if (item?.tier === "free") freeNames.push(name);
    else if (item?.tier === "pro" || (await findProItem(name))) proNames.push(name);
    else return textResult(`Unknown component "${name}".`, true);
  }

  if (proNames.length > 0) {
    if (!identity) throw new ProAuthRequiredError();
    if (!(await hasProAccess(identity.userId))) {
      return textResult(`Pro plan required for: ${proNames.join(", ")}`, true);
    }
  }

  const lines = [
    ...(freeNames.length > 0
      ? [`npx shadcn@latest add ${freeNames.map((name) => `${REGISTRY_URL}/r/${name}.json`).join(" ")}`]
      : []),
    ...(proNames.length > 0
      ? [`npx shadcn@latest add ${proNames.map((name) => `@uiora-pro/${name}`).join(" ")}`]
      : []),
    "",
    "Install foundation once per project and import it in the root layout:",
    "npx shadcn@latest add @uiora/foundation",
    'import "@/components/uiora/foundation.css";',
    ...(proNames.length > 0
      ? ["", "Pro installs require UIORA_PRO_TOKEN in components.json headers."]
      : []),
  ];
  return textResult(lines.join("\n"));
}

async function getSkill(args: Record<string, unknown>) {
  const requestedSkill = String(args.skill ?? "uiora");
  const skill = isSkillName(requestedSkill) ? requestedSkill : "uiora";
  const requested = String(args.file ?? "SKILL.md");
  const meta = await getSkillMeta(skill);
  if (isSkillAsset(requested, skill)) {
    return textResult(withSkillMeta(await readSkillAsset(requested, skill), meta, skill));
  }
  const content = await readSkillFile(
    isSkillFile(requested, skill) ? requested : "SKILL.md",
    skill,
  );
  return textResult(withSkillMeta(content, meta, skill));
}

interface ReleaseNote {
  version: string;
  date: string;
  summary?: string;
  contentHash?: string | null;
  contentHashNote?: string;
  changedFiles?: string[];
  changes: Array<{
    item: string;
    kind: string;
    tier: string;
    type: string;
    title: string;
    body?: string;
    action: string;
    files?: string[];
  }>;
}

async function getChangelog(args: Record<string, unknown>) {
  const requested = typeof args.version === "string" ? args.version.trim() : "";
  let releases: ReleaseNote[] = [];
  try {
    const raw = await readFile(
      path.join(process.cwd(), "content", "generated", "changelog.json"),
      "utf8",
    );
    releases = (JSON.parse(raw) as { releases?: ReleaseNote[] }).releases ?? [];
  } catch {
    return textResult("No changelog has been published yet.", true);
  }

  const selected = requested
    ? releases.filter((release) => release.version === requested)
    : releases;

  if (selected.length === 0) {
    return textResult(`No release found for version "${requested}".`, true);
  }

  const release = selected[0];
  const structured = requested
    ? {
        version: release.version,
        contentHash: release.contentHash ?? null,
        ...(release.contentHashNote ? { contentHashNote: release.contentHashNote } : {}),
        changedFiles: release.changedFiles ?? [],
        summary: release.summary ?? "",
        date: release.date,
        changes: release.changes,
      }
    : {
        releases: selected.map((release) => ({
          version: release.version,
          contentHash: release.contentHash ?? null,
          ...(release.contentHashNote ? { contentHashNote: release.contentHashNote } : {}),
          changedFiles: release.changedFiles ?? [],
          summary: release.summary ?? "",
          date: release.date,
          changes: release.changes,
        })),
      };
  return {
    content: [{ type: "text" as const, text: JSON.stringify(structured, null, 2) }],
    structuredContent: structured,
  };
}

async function callTool(
  name: string,
  args: Record<string, unknown>,
  identity: McpIdentity | null,
) {
  switch (name) {
    case "search_components":
      return searchComponents(args, identity);
    case "list_components":
      return listComponents(args);
    case "get_component":
      return getComponent(args, identity);
    case "get_install_command":
      return getInstallCommand(args, identity);
    case "get_skill":
      return getSkill(args);
    case "get_changelog":
      return getChangelog(args);
    default:
      return textResult(`Unknown tool "${name}".`, true);
  }
}

async function handleMessage(message: JsonRpcRequest, identity: McpIdentity | null) {
  const { method, id } = message;
  const hasId = id !== undefined && id !== null;

  // Notifications (no id) are acknowledged without a response body.
  if (!hasId) {
    return null;
  }

  switch (method) {
    case "initialize":
      return rpcResult(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions:
          "uiora is a React component library distributed as a shadcn registry. Free tools work without authentication. Pro components require an OAuth login or a uiora_pro_ PAT; a 401 response points to /.well-known/oauth-protected-resource. Use search_components / list_components to find a component, get_component to read it, get_install_command to install, and get_skill for design, motion, accessibility, and responsive rules.",
      });
    case "ping":
      return rpcResult(id, {});
    case "tools/list":
      return rpcResult(id, { tools: TOOLS });
    case "tools/call": {
      const params = (message.params ?? {}) as { name?: string; arguments?: Record<string, unknown> };
      if (!params.name) {
        return rpcError(id, -32602, "Invalid params: missing tool name");
      }
      try {
        const result = await callTool(params.name, params.arguments ?? {}, identity);
        return rpcResult(id, result);
      } catch (error) {
        if (error instanceof ProAuthRequiredError) throw error;
        return rpcError(id, -32603, "Tool execution failed", {
          message: error instanceof Error ? error.message : String(error),
        });
      }
    }
    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

function mcpUnauthorized() {
  return new Response(
    JSON.stringify(
      rpcError(null, -32001, "Authentication required for Pro content.", {
        resource_metadata: `${SITE_URL}/.well-known/oauth-protected-resource`,
      }),
    ),
    {
      status: 401,
      headers: {
        "content-type": "application/json",
        "www-authenticate": `Bearer resource_metadata="${SITE_URL}/.well-known/oauth-protected-resource"`,
        ...CORS_HEADERS,
      },
    },
  );
}

/** 远端只读 MCP 服务器（Streamable HTTP，无状态）。 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(rpcError(null, -32700, "Parse error"), 400);
  }

  const identity = await resolveMcpIdentity(request).catch(() => null);

  try {
    if (Array.isArray(body)) {
      const responses = [];
      for (const message of body as JsonRpcRequest[]) {
        const response = await handleMessage(message, identity);
        if (response) responses.push(response);
      }
      if (responses.length === 0) {
        return new Response(null, { status: 202, headers: CORS_HEADERS });
      }
      return jsonResponse(responses);
    }

    const response = await handleMessage(body as JsonRpcRequest, identity);
    if (!response) {
      return new Response(null, { status: 202, headers: CORS_HEADERS });
    }
    return jsonResponse(response);
  } catch (error) {
    if (error instanceof ProAuthRequiredError) return mcpUnauthorized();
    throw error;
  }
}

export function GET() {
  return new Response("Method Not Allowed. Connect with POST to this URL.", {
    status: 405,
    headers: { allow: "POST, OPTIONS", ...CORS_HEADERS },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
