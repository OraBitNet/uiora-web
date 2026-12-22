"use client";

import * as React from "react";
import { ArrowUpRight, ChevronDown, FileCode2, Terminal } from "lucide-react";
import { InstallCommand } from "@/components/site/code-block";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { CopyButton } from "@/components/uiora/copy-button/copy-button";

const MCP_URL = "https://ui.orabit.net/api/mcp";

/*
 * Cursor 的安装深链把单个 server 配置做 base64：
 * {"url":"https://ui.orabit.net/api/mcp"}
 */
const CURSOR_INSTALL_URL =
  "cursor://anysphere.cursor-deeplink/mcp/install?name=uiora&config=eyJ1cmwiOiJodHRwczovL3VpLm9yYWJpdC5uZXQvYXBpL21jcCJ9";

/* VS Code 的安装深链把 server 配置做 URL 编码。 */
const VSCODE_INSTALL_URL =
  "vscode:mcp/install?%7B%22name%22%3A%22uiora%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fui.orabit.net%2Fapi%2Fmcp%22%7D";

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

const HOME_CLIENTS = [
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
] as const;

const CLIENTS = [
  ...HOME_CLIENTS,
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

function HomePanel({ client }: { client: (typeof HOME_CLIENTS)[number] }) {
  return (
    <>
      {"command" in client ? (
        <>
          <p>
            {client.id === "claude-code"
              ? "在项目根目录运行以下命令："
              : "在终端运行以下 Codex 命令："}
          </p>
          <InstallCommand command={client.command} />
        </>
      ) : (
        <>
          <p>在 {client.label} 中确认添加 uiora 服务器。</p>
          <div className="s-mcp-actions">
            <InstallLink client={client} />
          </div>
        </>
      )}
      <details className="s-home-manual">
        <summary>
          <FileCode2 aria-hidden="true" size={16} strokeWidth={1.8} />
          手动配置
          <ChevronDown aria-hidden="true" size={16} strokeWidth={1.8} />
        </summary>
        <div className="s-home-config">
          <div className="s-home-config-file">
            <code>{client.filename}</code>
            <CopyButton value={client.config} label="复制配置" iconOnly variant="plain" />
          </div>
          <pre><code>{client.config}</code></pre>
        </div>
      </details>
    </>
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
            任何支持 Streamable HTTP 的 MCP 客户端都可以使用下面的标准配置。
          </p>
          <ConfigBlock client={client} />
        </>
      );
  }
}

export function McpInstall({ variant = "docs" }: { variant?: "docs" | "home" }) {
  const home = variant === "home";
  const clients: readonly Client[] = home ? HOME_CLIENTS : CLIENTS;
  const [active, setActive] = React.useState<Client["id"]>("claude-code");
  const uid = React.useId().replace(/:/g, "");
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  function onTabKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = clients.findIndex((client) => client.id === active);
    let next: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % clients.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + clients.length) % clients.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = clients.length - 1;
    }

    if (next === null) return;
    event.preventDefault();
    setActive(clients[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="s-mcp">
      {home && (
        <div className="s-home-mcp-head">
          <Terminal aria-hidden="true" size={18} strokeWidth={1.8} />
          <h3>接入 uiora MCP</h3>
          <span>只读 · 无需登录</span>
        </div>
      )}
      <div className="s-mcp-tabs" role="tablist" aria-label="MCP 客户端" onKeyDown={onTabKeyDown}>
        {clients.map((client, index) => (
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

      {clients.map((client) => (
        <div
          key={client.id}
          className="s-mcp-panel"
          role="tabpanel"
          id={`${uid}-panel-${client.id}`}
          aria-labelledby={`${uid}-tab-${client.id}`}
          hidden={client.id !== active}
        >
          {home ? (
            client.id === active && client.id !== "generic" && <HomePanel client={client} />
          ) : (
            <ClientPanel client={client} />
          )}
        </div>
      ))}
    </div>
  );
}
