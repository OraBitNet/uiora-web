"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { InstallCommand } from "@/components/site/code-block";
import { CodeBlock } from "@/components/uiora/code-block/code-block";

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

const CLAUDE_CODE_CONFIG = `{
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

const GENERIC_CONFIG = `{
  "mcpServers": {
    "uiora": {
      "type": "http",
      "url": "${MCP_URL}"
    }
  }
}`;

const CLIENTS = [
  { id: "claude-code", label: "Claude Code" },
  { id: "cursor", label: "Cursor" },
  { id: "vscode", label: "VS Code" },
  { id: "codex", label: "Codex" },
  { id: "generic", label: "通用" },
] as const;

type ClientId = (typeof CLIENTS)[number]["id"];

function ClientPanel({ client }: { client: ClientId }) {
  switch (client) {
    case "claude-code":
      return (
        <>
          <p className="s-body">
            在项目根目录运行下面的命令；也可以把项目级配置写进
            <code> .mcp.json </code>并提交，团队成员打开项目时会看到批准提示。
          </p>
          <InstallCommand command={CLAUDE_CODE_COMMAND} />
          <CodeBlock code={CLAUDE_CODE_CONFIG} language="json" filename=".mcp.json" />
        </>
      );
    case "cursor":
      return (
        <>
          <div className="s-mcp-actions">
            <a className="s-page-action" href={CURSOR_INSTALL_URL}>
              在 Cursor 中安装
              <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.8} />
            </a>
          </div>
          <p className="s-body">
            点击后 Cursor 会打开安装确认，不会静默写入。若浏览器拦截自定义协议，打开
            Cursor 的 MCP 设置手动添加：
          </p>
          <CodeBlock code={CURSOR_CONFIG} language="json" filename="~/.cursor/mcp.json" />
        </>
      );
    case "vscode":
      return (
        <>
          <div className="s-mcp-actions">
            <a className="s-page-action" href={VSCODE_INSTALL_URL}>
              在 VS Code 中安装
              <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.8} />
            </a>
          </div>
          <p className="s-body">
            VS Code 会先打开服务器详情供确认。也可以把配置写进工作区的
            <code> .vscode/mcp.json </code>：
          </p>
          <CodeBlock code={VSCODE_CONFIG} language="json" filename=".vscode/mcp.json" />
        </>
      );
    case "codex":
      return (
        <>
          <p className="s-body">
            用 Codex CLI 登记远程服务器，或直接把配置写进
            <code> ~/.codex/config.toml </code>。
          </p>
          <InstallCommand command={CODEX_COMMAND} />
          <CodeBlock code={CODEX_CONFIG} language="toml" filename="~/.codex/config.toml" />
        </>
      );
    case "generic":
      return (
        <>
          <p className="s-body">
            任何支持 Streamable HTTP 的 MCP 客户端都可以使用下面的标准配置。
          </p>
          <CodeBlock code={GENERIC_CONFIG} language="json" filename="mcp.json" />
        </>
      );
  }
}

export function McpInstall() {
  const [active, setActive] = React.useState<ClientId>("claude-code");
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
          <ClientPanel client={client.id} />
        </div>
      ))}
    </div>
  );
}
