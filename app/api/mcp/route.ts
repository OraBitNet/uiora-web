import { readFile } from "node:fs/promises";
import path from "node:path";
import { getRegistryItem, KIND_ORDER, libraryItems } from "@/content/generated/registry";
import { buildPublicComponentMarkdown, installCommandFor } from "@/content/public-context";
import {
  getSkillMeta,
  isSkillAsset,
  isSkillFile,
  isSkillName,
  readSkillAsset,
  readSkillFile,
  withSkillMeta,
} from "@/content/skill";
import { searchItems } from "@/lib/search/items";
import { rankByKeyword, type RankedItem, type SearchableItem } from "@/lib/search/rank";

export const dynamic = "force-dynamic";

const SERVER_INFO = { name: "uiora", version: "latest" };
const PROTOCOL_VERSION = "2025-06-18";
const REGISTRY_URL = "https://registry.orabit.net";

const CORS_HEADERS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, GET, OPTIONS",
  "access-control-allow-headers": "Content-Type, Mcp-Session-Id, MCP-Protocol-Version",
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

const TOOLS = [
  {
    name: "search_components",
    description:
      "Find browsable uiora items by intent or keyword, e.g. 'confirm a destructive action' or 'date picker'. Returns matching component names with one-line descriptions and install commands.",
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
      "Browse uiora items by kind in name order. Use search_components for topics or intent.",
    inputSchema: {
      type: "object",
      properties: {
        kind: { type: "string", enum: KIND_ORDER, description: "Optional item kind." },
        limit: { type: "number", description: "Max results (default 40)." },
      },
    },
  },
  {
    name: "get_component",
    description:
      "Get full details for one component: description, when to use and when not to, install, files, usage, props, accessibility, keyboard, motion, responsive, performance, notes for AI, and the integration contract when published. Returns Markdown.",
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
      "Read a uiora skill file. skill defaults to 'uiora'. uiora files: SKILL.md (entry point), INSTRUCTIONS.md, checklist.md, components.md, design.md, motion.md, accessibility.md, responsive.md, copy.md. migrate-from-shadcn files: SKILL.md, component-mapping.md, style-migration.md, verify.md. If the skill is already installed locally, read the local file first and only call this tool when it is missing or may be stale. Every response starts with the skill contentHash.",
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
      "Read structured uiora update notes. Returns { releases } newest first; each entry has id (date), date, contentHash, changedFiles, summary and changes. changes flags items that need reinstalling.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

async function searchComponents(args: Record<string, unknown>) {
  const query = String(args.query ?? "").trim();
  const limit = Math.max(1, Math.min(Number(args.limit ?? 8) || 8, 50));

  let matches: RankedItem<SearchableItem>[];
  try {
    matches = await searchItems(libraryItems, query, limit);
  } catch {
    // 远程 embedding 不可用时退回关键词，搜索本身不能把 MCP 工具打挂。
    matches = rankByKeyword(libraryItems, query, limit);
  }

  if (matches.length === 0) {
    return textResult(`No components matched "${query}". Try a broader intent or list_components.`);
  }

  const lines = matches.map(({ item }) => {
    const deps = item.dependencies?.length ? ` (deps: ${item.dependencies.join(", ")})` : "";
    return `- ${item.name} (${item.kind}) [${item.status ?? "beta"}] — ${item.description}${deps} — install: ${installCommandFor(item)}`;
  });
  return textResult(
    [
      `# ${matches.length} match${matches.length === 1 ? "" : "es"} for "${query}"`,
      "",
      ...lines,
      "",
      "Call get_component for full details. Install with the command shown on each line.",
    ].join("\n"),
  );
}

function listComponents(args: Record<string, unknown>) {
  if (Object.hasOwn(args, "category")) {
    return textResult(
      "The category filter was removed. Use kind (component, block, screen, ai) or search_components with a query.",
      true,
    );
  }
  const kind = args.kind;
  if (kind !== undefined && !KIND_ORDER.some((value) => value === kind)) {
    return textResult(`Unknown kind. Choose ${KIND_ORDER.join(", ")}.`, true);
  }
  const limit = Math.max(1, Math.trunc(Number(args.limit) || 40));

  const items = kind ? libraryItems.filter((item) => item.kind === kind) : libraryItems;
  if (!items.length) return textResult(`# 0 items in "${kind}"`);
  const top = items.slice(0, limit);

  const lines = top.map(
    (item) =>
      `- ${item.name} (${item.kind}, ${item.status}) — ${item.description} — install: ${installCommandFor(item)}`,
  );
  return textResult(
    [
      `# ${top.length}${items.length > top.length ? ` of ${items.length}` : ""} item${
        top.length === 1 ? "" : "s"
      }${kind ? ` in "${kind}"` : ""}`,
      "",
      ...lines,
      "",
      "Call get_component for full details.",
    ].join("\n"),
  );
}

function getComponent(args: Record<string, unknown>) {
  const name = String(args.name ?? "").replace(/^@uiora\//, "");
  const item = getRegistryItem(name);
  if (!item) {
    return textResult(`Unknown component "${name}". Use search_components or list_components.`, true);
  }
  return textResult(buildPublicComponentMarkdown(item, "en"));
}

function getInstallCommand(args: Record<string, unknown>) {
  const names = Array.isArray(args.names)
    ? args.names.map((value) => String(value).replace(/^@uiora\//, "")).filter(Boolean)
    : typeof args.name === "string"
      ? [String(args.name).replace(/^@uiora\//, "")]
      : [];
  if (names.length === 0) {
    return textResult("Provide one or more component names, e.g. names: ['dialog','switch'].", true);
  }

  const known: string[] = [];
  for (const name of names) {
    if (!getRegistryItem(name)) return textResult(`Unknown component "${name}".`, true);
    known.push(name);
  }

  return textResult(
    [
      `npx shadcn@latest add ${known.map((name) => `${REGISTRY_URL}/r/${name}.json`).join(" ")}`,
      "",
      "Install foundation once per project and import it in the root layout:",
      "npx shadcn@latest add @uiora/foundation",
      'import "@/components/uiora/foundation.css";',
    ].join("\n"),
  );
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
  id: string;
  date: string;
  summary?: string;
  contentHash?: string | null;
  contentHashNote?: string;
  changedFiles?: string[];
  changes: Array<{
    item: string;
    kind: string;
    type: string;
    title: string;
    body?: string;
    action: string;
    files?: string[];
  }>;
}

async function getChangelog() {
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

  const structured = {
    releases: releases.map((entry) => ({
      id: entry.id,
      contentHash: entry.contentHash ?? null,
      ...(entry.contentHashNote ? { contentHashNote: entry.contentHashNote } : {}),
      changedFiles: entry.changedFiles ?? [],
      summary: entry.summary ?? "",
      date: entry.date,
      changes: entry.changes,
    })),
  };
  return {
    content: [{ type: "text" as const, text: JSON.stringify(structured, null, 2) }],
    structuredContent: structured,
  };
}

async function callTool(name: string, args: Record<string, unknown>) {
  switch (name) {
    case "search_components":
      return searchComponents(args);
    case "list_components":
      return listComponents(args);
    case "get_component":
      return getComponent(args);
    case "get_install_command":
      return getInstallCommand(args);
    case "get_skill":
      return getSkill(args);
    case "get_changelog":
      return getChangelog();
    default:
      return textResult(`Unknown tool "${name}".`, true);
  }
}

async function handleMessage(message: JsonRpcRequest) {
  const { method, id } = message;
  const hasId = id !== undefined && id !== null;

  if (!hasId) return null;

  switch (method) {
    case "initialize":
      return rpcResult(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions:
          "uiora is a React component library distributed as a shadcn registry. Every component is public: no authentication is required. Use search_components / list_components to find a component, get_component to read it, get_install_command to install, and get_skill for design, motion, accessibility, and responsive rules.",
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
        const result = await callTool(params.name, params.arguments ?? {});
        return rpcResult(id, result);
      } catch (error) {
        return rpcError(id, -32603, "Tool execution failed", {
          message: error instanceof Error ? error.message : String(error),
        });
      }
    }
    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

/** 远端只读 MCP 服务器（Streamable HTTP，无状态、无需鉴权）。 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(rpcError(null, -32700, "Parse error"), 400);
  }

  if (Array.isArray(body)) {
    const responses = [];
    for (const message of body as JsonRpcRequest[]) {
      const response = await handleMessage(message);
      if (response) responses.push(response);
    }
    if (responses.length === 0) {
      return new Response(null, { status: 202, headers: CORS_HEADERS });
    }
    return jsonResponse(responses);
  }

  const response = await handleMessage(body as JsonRpcRequest);
  if (!response) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }
  return jsonResponse(response);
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
