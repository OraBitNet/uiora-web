import type { Metadata } from "next";
import Link from "next/link";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import { InstallCommand } from "@/components/site/code-block";
import { McpInstall } from "@/components/site/mcp-install";
import { CodeBlock } from "@/components/uiora/code-block/code-block";

export const metadata: Metadata = {
  title: "AI 与 MCP",
  description:
    "让编码 agent 用上 uiora：远端 MCP 服务器、可安装的 Agent Skills（uiora 与 migrate-from-shadcn），以及面向 AI 的可读上下文。",
  alternates: { canonical: "/docs/ai" },
};

const TOC = [
  { id: "mcp", label: "MCP 服务器" },
  { id: "mcp-install", label: "安装 MCP" },
  { id: "pro-access", label: "Pro 访问" },
  { id: "skill", label: "Agent Skill" },
  { id: "migration-skill", label: "迁移 Skill" },
  { id: "context", label: "可读上下文" },
  { id: "prompt", label: "试一条提示词" },
];

const skillReadSnippet = `# 直接读取入口文件，或把始终生效的规则贴进 AGENTS.md / CLAUDE.md
https://ui.orabit.net/skills/uiora/SKILL.md
https://ui.orabit.net/skills/uiora/INSTRUCTIONS.md

# 迁移 Skill
https://ui.orabit.net/skills/migrate-from-shadcn/SKILL.md
https://ui.orabit.net/skills/migrate-from-shadcn/component-mapping.md`;

const promptSnippet = `用 uiora 做一个设置页：通过 uiora MCP 找到
资料表单、通知开关和删除操作对应的组件，用 shadcn CLI 安装，
并在浅色与深色主题下各检查一遍。`;

export default function AiDocsPage() {
  return (
    <DocsShell toc={TOC}>
      <div className="s-page-head">
        <h1 className="s-h1">AI 与 MCP</h1>
        <p className="s-lede">
          uiora 为 AI 辅助开发准备了三层能力：一个远端只读 MCP 服务器、两个可安装
          的 Agent Skill（uiora 与 migrate-from-shadcn），以及一套面向 AI 的纯文本 /
          JSON 可读上下文。把它接进编码 agent，agent 就能先检索、再阅读、最后一条命令
          安装，而不是靠猜。
        </p>
      </div>

      <DocSection id="mcp" title="MCP 服务器（Beta）">
        <p className="s-body">
          远端只读服务器，地址是
          <code> https://ui.orabit.net/api/mcp </code>
          。支持 Claude（Web/Desktop）、Claude Code、Cursor、VS Code、Codex、
          Windsurf 以及其他兼容 Streamable HTTP 的客户端。
        </p>
        <p className="s-body">
          MCP 仍处于 Beta：工具与响应字段会持续演进，重要集成请以
          <code> get_changelog </code> 的版本与 <code>contentHash</code> 为准。
        </p>

        <h3 className="s-example-title s-mcp-install-title" id="mcp-install">
          安装到你的 Agent
        </h3>
        <p className="s-body">
          Cursor 与 VS Code 可以直接一键安装；Claude Code、Codex 用一条命令登记；
          通用客户端提供标准配置片段。所有方式连接的都是同一个只读服务器。
        </p>
        <McpInstall />

        <p className="s-body">它提供六个工具：</p>
        <ul className="s-body">
          <li>
            <code>search_components</code>：按意图检索组件，例如「确认破坏性操作」。
          </li>
          <li>
            <code>list_components</code>：按分类浏览。
          </li>
          <li>
            <code>get_component</code>：读取单个组件的说明、Props、可访问性、动效、
            响应式、性能与 AI 说明。
          </li>
          <li>
            <code>get_install_command</code>：把多个组件拼成一条 shadcn 安装命令。
          </li>
          <li>
            <code>get_skill</code>：读取 Skill 的任意分册，<code>skill</code> 参数支持
            <code> uiora </code> 与 <code>migrate-from-shadcn</code>。已安装本地
            Skill 时先读本地文件；未安装或怀疑过期时再调用，返回内容带版本号与哈希。
          </li>
          <li>
            <code>get_changelog</code>：返回结构化发布数据，包含
            <code> version </code>、<code>contentHash</code>、<code>changedFiles</code>、
            <code>summary</code> 与逐条 changes。
          </li>
        </ul>
      </DocSection>

      <DocSection id="pro-access" title="Pro 访问">
        <p className="s-body">
          免费组件无需登录即可检索与阅读。请求 Pro 组件时，服务器返回 401，并在
          WWW-Authenticate 中指向上面的 OAuth 元数据地址；支持 MCP OAuth 的客户端
          会打开站内登录并自动换取访问令牌。也可以使用账户页创建的
          <code> uiora_pro_ </code> 令牌直接作为 Bearer。
        </p>
        <CodeBlock
          code={`GET /.well-known/oauth-protected-resource
GET /.well-known/oauth-authorization-server

# 1. 先初始化（无令牌也可）
curl -X POST https://ui.orabit.net/api/mcp \\
  -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"uiora-check","version":"1.0.0"}}}'

# 2. 再带 PAT 重试 Pro 工具
curl -X POST https://ui.orabit.net/api/mcp \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $UIORA_PRO_TOKEN" \\
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"get_component","arguments":{"name":"spotlight-card"}}}'`}
        />
        <p className="s-small">
          MCP 访问令牌有效期 30 天；账户 PAT 在退款或撤销后失效，约束的是后续升级
          与 MCP 访问，已经下载进仓库的源码仍归用户所有。
        </p>
        <p className="s-body">
          Pro 条目的 <code>get_component</code> 还会返回成熟度（stable / beta /
          experimental）与接入契约：回调签名、状态归属、失败默认行为和必须替换的
          演示数据。文档站与 Skill 读取的是同一份契约，不要从截图或相似组件推断 API。
        </p>
      </DocSection>

      <DocSection id="skill" title="Agent Skill">
        <p className="s-body">
          安装到项目内，agent 打开就会读到。用 shadcn CLI 一条命令即可，会落到
          <code> .claude/skills/uiora/ </code>：
        </p>
        <InstallCommand command="npx shadcn@latest add https://ui.orabit.net/r/uiora-skill.json" />
        <p className="s-body">
          其他工具的落点：Claude Code 用 <code>.claude/skills/uiora/</code>（或用户级
          <code> ~/.claude/skills/uiora/</code>）；Codex 把 <code>INSTRUCTIONS.md</code>
          贴进项目 <code>AGENTS.md</code> 或 <code>~/.codex/AGENTS.md</code>，完整 Skill
          也可放到 <code>~/.codex/skills/uiora/</code>；Cursor 写入
          <code> .cursor/rules/uiora.mdc</code>。也可以直接读取原始文件：
        </p>
        <CodeBlock code={skillReadSnippet} />
        <p className="s-small">
          Skill 包含 SKILL.md（入口）、INSTRUCTIONS.md、checklist.md、components.md、
          design.md、motion.md、accessibility.md、responsive.md、copy.md 与 pro.md。
          SKILL.md 按任务给出阅读路由，只加载当前任务需要的分册。
        </p>
      </DocSection>

      <DocSection id="migration-skill" title="迁移 Skill（migrate-from-shadcn）">
        <p className="s-body">
          从 shadcn/ui + Tailwind 迁到 uiora 是一个独立任务：组件 API 不同、
          样式体系不同，还需要机械替换 import。迁移以 Skill 分发：入口、映射、
          样式规则、验收清单和一个替换 CLI 一起装到项目的
          <code> .claude/skills/migrate-from-shadcn/ </code>。
        </p>
        <InstallCommand command="npx shadcn@latest add https://ui.orabit.net/r/migrate-from-shadcn-skill.json" />
        <p className="s-body">Skill 按任务路由，只加载当前任务需要的分册：</p>
        <ul className="s-body">
          <li>
            <Link href="/skills/migrate-from-shadcn/SKILL.md">
              <code>SKILL.md</code>
            </Link>
            ：入口、工作流与任务路由。
          </li>
          <li>
            <Link href="/skills/migrate-from-shadcn/component-mapping.md">
              <code>component-mapping.md</code>
            </Link>
            ：shadcn 到 uiora 的组件映射与手工改写规则。
          </li>
          <li>
            <Link href="/skills/migrate-from-shadcn/style-migration.md">
              <code>style-migration.md</code>
            </Link>
            ：Tailwind class、<code>cn()</code> 与变体迁移到 CSS Modules 和语义 token。
          </li>
          <li>
            <Link href="/skills/migrate-from-shadcn/verify.md">
              <code>verify.md</code>
            </Link>
            ：交付前的类型、构建、视觉与键盘验收。
          </li>
          <li>
            <code>scripts/migrate-from-shadcn.mjs</code> 与
            <code> scripts/lib/shadcn-migration.mjs</code>：import 机械替换与差异报告。
          </li>
        </ul>
        <p className="s-body">
          先跑 dry-run 读报告，确认后再改写可安全替换的 import：
        </p>
        <CodeBlock
          code={`# 默认 dry-run，只输出报告
node .claude/skills/migrate-from-shadcn/scripts/migrate-from-shadcn.mjs .

# 机器可读报告
node .claude/skills/migrate-from-shadcn/scripts/migrate-from-shadcn.mjs . --json

# 只改写可安全替换的 import
node .claude/skills/migrate-from-shadcn/scripts/migrate-from-shadcn.mjs . --write`}
          language="bash"
          filename="terminal"
        />
        <p className="s-small">
          未安装本地 Skill 时，用 <code>get_skill</code> 加
          <code> skill: "migrate-from-shadcn" </code> 读取入口或分册；Skill 安装包由
          <Link href="/r/migrate-from-shadcn-skill.json"> /r/migrate-from-shadcn-skill.json </Link>
          提供。
        </p>
      </DocSection>

      <DocSection id="context" title="可读上下文">
        <p className="s-body">纯文本与 JSON，给 agent、检索与你自己的工具读取：</p>
        <ul className="s-body">
          <li>
            <Link href="https://ui.orabit.net/llms.txt">/llms.txt</Link>：全库索引，带每条安装命令。
          </li>
          <li>
            <Link href="https://ui.orabit.net/llms-full.txt">/llms-full.txt</Link>：整库合并为一份 Markdown。
          </li>
          <li>
            <Link href="https://ui.orabit.net/llms-small.txt">/llms-small.txt</Link>：每个组件一行的概览版。
          </li>
          <li>
            <Link href="https://registry.orabit.net/r/registry.json">/r/registry.json</Link>：shadcn registry 索引。
          </li>
          <li>
            <Link href="https://registry.orabit.net/r/catalog.json">/r/catalog.json</Link>：带 keywords 与 useCases 的目录。
          </li>
          <li>
            <code>/components/&#123;name&#125;/markdown</code>：任意组件页的 Markdown 版本。
          </li>
        </ul>
      </DocSection>

      <DocSection id="prompt" title="试一条提示词">
        <p className="s-body">点名要做的事，而不是具体的标签。agent 会先检索 uiora，再动手写。</p>
        <CodeBlock code={promptSnippet} />
        <p className="s-small">
          组件清单仍以 registry 为准：<Link href="/components">浏览组件</Link>，或看
          <Link href="/docs"> 安装指南</Link>。
        </p>
      </DocSection>
    </DocsShell>
  );
}
