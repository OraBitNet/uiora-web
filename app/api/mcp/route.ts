import { readFile } from "node:fs/promises";
import path from "node:path";
import { buildComponentMarkdown } from "@/content/markdown";
import { getRegistryItem, registry } from "@/registry/registry";

export const dynamic = "force-dynamic";

const SERVER_INFO = { name: "uiora", version: "1.0.0" };
const PROTOCOL_VERSION = "2025-06-18";
const REGISTRY_URL = "https://registry.orabit.net";
const SKILL_DIR = path.join(process.cwd(), "content", "skills", "uiora");
const SKILL_FILES = [
  "SKILL.md",
  "INSTRUCTIONS.md",
  "checklist.md",
  "design.md",
  "motion.md",
  "accessibility.md",
  "responsive.md",
  "components.md",
  "copy.md",
];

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
      "Get full details for one component: description, when to use and when not to, install, files, usage, props, accessibility, keyboard, motion, responsive, performance, and notes for AI. Returns Markdown.",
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
      "Read a uiora skill file: SKILL.md (entry point), INSTRUCTIONS.md, checklist.md, components.md, design.md, motion.md, accessibility.md, responsive.md, or copy.md.",
    inputSchema: {
      type: "object",
      properties: {
        file: { type: "string", description: "Skill file name, defaults to SKILL.md." },
      },
    },
  },
];

function searchComponents(args: Record<string, unknown>) {
  const query = String(args.query ?? "").toLowerCase().trim();
  const limit = Math.max(1, Math.min(Number(args.limit ?? 8) || 8, 50));
  const tokens = query.split(/\s+/).filter(Boolean);

  const scored = registry.map((item) => {
    const haystack = [
      item.name,
      item.title,
      item.description,
      item.descriptionZh ?? "",
      item.whenToUse ?? "",
      item.category,
    ]
      .join(" ")
      .toLowerCase();
    let score = 0;
    for (const token of tokens) {
      if (!haystack.includes(token)) continue;
      score += 1;
      if (item.name.includes(token)) score += 3;
      if (item.title.toLowerCase().includes(token)) score += 2;
    }
    return { item, score };
  });

  const filtered = tokens.length ? scored.filter((entry) => entry.score > 0) : scored;
  filtered.sort((a, b) => b.score - a.score);
  const top = filtered.slice(0, limit);

  if (top.length === 0) {
    return textResult(`No components matched "${query}". Try a broader intent or list_components.`);
  }

  const lines = top.map(
    ({ item }) =>
      `- ${item.name} — ${item.description}${
        item.dependencies?.length ? ` (deps: ${item.dependencies.join(", ")})` : ""
      }`,
  );
  return textResult(
    [
      `# ${top.length} match${top.length === 1 ? "" : "es"} for "${query}"`,
      "",
      ...lines,
      "",
      "Call get_component for full details, then npx shadcn@latest add @uiora/<name>.",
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

  const lines = top.map((item) => `- ${item.name} (${item.category}) — ${item.description}`);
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

function getComponent(args: Record<string, unknown>) {
  const name = String(args.name ?? "").replace(/^@uiora\//, "");
  const item = getRegistryItem(name);
  if (!item) {
    return textResult(`Unknown component "${name}". Use search_components or list_components.`, true);
  }
  return textResult(buildComponentMarkdown(item, "en"));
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
  const urls = names.map((name) => `${REGISTRY_URL}/r/${name}.json`);
  const lines = [
    `npx shadcn@latest add ${urls.join(" ")}`,
    "",
    "Install foundation once per project and import it in the root layout:",
    "npx shadcn@latest add @uiora/foundation",
    'import "@/components/uiora/foundation.css";',
  ];
  return textResult(lines.join("\n"));
}

async function getSkill(args: Record<string, unknown>) {
  const requested = String(args.file ?? "SKILL.md");
  const file = SKILL_FILES.includes(requested) ? requested : "SKILL.md";
  const content = await readFile(path.join(SKILL_DIR, file), "utf8");
  return textResult(content);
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
    default:
      return textResult(`Unknown tool "${name}".`, true);
  }
}

async function handleMessage(message: JsonRpcRequest) {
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
          "uiora is a React component library distributed as a shadcn registry. Use search_components / list_components to find a component, get_component to read it, get_install_command to install, and get_skill for the design, motion, accessibility, and responsive rules.",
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

/** 远端只读 MCP 服务器（Streamable HTTP，无状态）。 */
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
