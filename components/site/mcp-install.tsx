"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { InstallCommand } from "@/components/site/code-block";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { MCP_URL } from "@/lib/config";

const cursorConfig = btoa(JSON.stringify({ url: MCP_URL }));
const CURSOR_INSTALL_URL = `cursor://anysphere.cursor-deeplink/mcp/install?name=uiora&config=${encodeURIComponent(cursorConfig)}`;
const vscodeConfig = { name: "uiora", type: "http", url: MCP_URL };
const VSCODE_INSTALL_URL = `vscode:mcp/install?${encodeURIComponent(JSON.stringify(vscodeConfig))}`;

const CLAUDE_CODE_COMMAND = `claude mcp add --transport http uiora ${MCP_URL}`;
const CODEX_COMMAND = `codex mcp add uiora --url ${MCP_URL}`;

const HTTP_CONFIG = `{
  "mcpServers": {
    "uiora": {
      "type": "http",
      "url": "${MCP_URL}"
    }
  }
}`;

const CURSOR_CONFIG = `{
  "mcpServers": {
    "uiora": {
      "url": "${MCP_URL}"
    }
  }
}`;

const VSCODE_CONFIG = `{
  "servers": {
    "uiora": {
      "type": "http",
      "url": "${MCP_URL}"
    }
  }
}`;

const CODEX_CONFIG = `[mcp_servers.uiora]
url = "${MCP_URL}"`;

const CLIENTS = [
  {
    id: "claude-code",
    label: "Claude Code",
    command: CLAUDE_CODE_COMMAND,
    config: HTTP_CONFIG,
    filename: ".mcp.json",
  },
  {
    id: "cursor",
    label: "Cursor",
    href: CURSOR_INSTALL_URL,
    config: CURSOR_CONFIG,
    filename: "~/.cursor/mcp.json",
  },
  {
    id: "vscode",
    label: "VS Code",
    href: VSCODE_INSTALL_URL,
    config: VSCODE_CONFIG,
    filename: ".vscode/mcp.json",
  },
  {
    id: "codex",
    label: "Codex",
    command: CODEX_COMMAND,
    config: CODEX_CONFIG,
    filename: "~/.codex/config.toml",
  },
  { id: "generic", label: "通用", config: HTTP_CONFIG, filename: "mcp.json" },
] as const;

type Client = (typeof CLIENTS)[number];

function InstallLink({ client }: { client: Extract<Client, { href: string }> }) {
  return (
    <a className="s-page-action" href={client.href}>
      在 {client.label} 中安装
      <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.8} />
    </a>
  );
}

function ConfigBlock({ client }: { client: Client }) {
  return (
    <CodeBlock
      code={client.config}
      language={client.id === "codex" ? "toml" : "json"}
      filename={client.filename}
    />
  );
}

function ClientPanel({ client }: { client: Client }) {
  switch (client.id) {
    case "claude-code":
      return (
        <>
          <p className="s-body">
            在项目根目录运行下面的命令；也可以把项目级配置写进
            <code> {client.filename} </code>并提交，团队成员打开项目时会看到批准提示。
          </p>
          <InstallCommand command={client.command} />
          <ConfigBlock client={client} />
        </>
      );
    case "cursor":
      return (
        <>
          <div className="s-mcp-actions">
            <InstallLink client={client} />
          </div>
          <p className="s-body">
            点击后 Cursor 会打开安装确认，不会静默写入。若浏览器拦截自定义协议，打开
            Cursor 的 MCP 设置手动添加：
          </p>
          <ConfigBlock client={client} />
        </>
      );
    case "vscode":
      return (
        <>
          <div className="s-mcp-actions">
            <InstallLink client={client} />
          </div>
          <p className="s-body">
            VS Code 会先打开服务器详情供确认。也可以把配置写进工作区的
            <code> {client.filename} </code>：
          </p>
          <ConfigBlock client={client} />
        </>
      );
    case "codex":
      return (
        <>
          <p className="s-body">
            用 Codex CLI 登记远程服务器，或直接把配置写进
            <code> {client.filename} </code>。
          </p>
          <InstallCommand command={client.command} />
          <ConfigBlock client={client} />
        </>
      );
    case "generic":
      return (
        <>
          <p className="s-body">
            支持 MCP 2026-07-28 和 Streamable HTTP 的客户端都可以使用下面的标准配置。
          </p>
          <ConfigBlock client={client} />
        </>
      );
  }
}

export function McpInstall() {
  const [active, setActive] = React.useState<Client["id"]>("claude-code");
  const uid = React.useId().replace(/:/g, "");
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  function onTabKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = CLIENTS.findIndex((client) => client.id === active);
    let next: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % CLIENTS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + CLIENTS.length) % CLIENTS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = CLIENTS.length - 1;
    }

    if (next === null) return;
    event.preventDefault();
    setActive(CLIENTS[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="s-mcp">
      <div className="s-mcp-tabs" role="tablist" aria-label="MCP 客户端" onKeyDown={onTabKeyDown}>
        {CLIENTS.map((client, index) => (
          <button
            key={client.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${client.id}`}
            aria-controls={`${uid}-panel-${client.id}`}
            aria-selected={client.id === active}
            tabIndex={client.id === active ? 0 : -1}
            onClick={() => setActive(client.id)}
          >
            {client.label}
          </button>
        ))}
      </div>

      {CLIENTS.map((client) => (
        <div
          key={client.id}
          className="s-mcp-panel"
          role="tabpanel"
          id={`${uid}-panel-${client.id}`}
          aria-labelledby={`${uid}-tab-${client.id}`}
          hidden={client.id !== active}
        >
          <ClientPanel client={client} />
        </div>
      ))}
    </div>
  );
}
