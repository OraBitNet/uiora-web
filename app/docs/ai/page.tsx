import type { Metadata } from "next";
import Link from "next/link";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import { InstallCommand } from "@/components/site/code-block";
import { CodeBlock } from "@/components/uiora/code-block/code-block";

export const metadata: Metadata = {
  title: "AI 与 MCP",
  description:
    "让编码 agent 用上 uiora：远端 MCP 服务器、Agent Skill、以及面向 AI 的可读上下文。",
  alternates: { canonical: "/docs/ai" },
};

const TOC = [
  { id: "mcp", label: "MCP 服务器" },
  { id: "pro-access", label: "Pro 访问" },
  { id: "skill", label: "Agent Skill" },
  { id: "context", label: "可读上下文" },
  { id: "prompt", label: "试一条提示词" },
];

const mcpAddSnippet = `claude mcp add --transport http uiora https://ui.orabit.net/api/mcp`;

const skillReadSnippet = `# 直接读取入口文件，或把始终生效的规则贴进 AGENTS.md / CLAUDE.md
https://ui.orabit.net/skills/uiora/SKILL.md
https://ui.orabit.net/skills/uiora/INSTRUCTIONS.md`;

const promptSnippet = `用 uiora 做一个设置页：通过 uiora MCP 找到
资料表单、通知开关和删除操作对应的组件，用 shadcn CLI 安装，
并在浅色与深色主题下各检查一遍。`;

export default function AiDocsPage() {
  return (
    <DocsShell toc={TOC}>
      <div className="s-page-head">
        <h1 className="s-h1">AI 与 MCP</h1>
        <p className="s-lede">
          uiora 为 AI 辅助开发准备了三层能力：一个远端只读 MCP 服务器、一个可安装
          的 Agent Skill，以及一套面向 AI 的纯文本 / JSON 可读上下文。把它接进编码
          agent，agent 就能先检索、再阅读、最后一条命令安装，而不是靠猜。
        </p>
      </div>

      <DocSection id="mcp" title="MCP 服务器">
        <p className="s-body">
          远端只读服务器，地址是
          <code> https://ui.orabit.net/api/mcp </code>
          。在 Claude 的 Settings 页面打开 Connectors，添加自定义连接器并粘贴该地址；
          Claude Code 可以用命令行登记。
        </p>
        <CodeBlock code={mcpAddSnippet} />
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
            <code>get_skill</code>：读取 Skill 的任意分册。
          </li>
          <li>
            <code>get_changelog</code>：读取发布记录，判断某个组件是否需要重装。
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

# 手动调试：把 PAT 放进 Authorization
curl -X POST https://ui.orabit.net/api/mcp \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $UIORA_PRO_TOKEN" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_component","arguments":{"name":"button"}}}'`}
        />
        <p className="s-small">
          MCP 访问令牌有效期 30 天；账户 PAT 在退款或撤销后立即失效。
        </p>
      </DocSection>

      <DocSection id="skill" title="Agent Skill">
        <p className="s-body">
          安装到项目内，agent 打开就会读到。用 shadcn CLI 一条命令即可，会落到
          <code> .claude/skills/uiora/ </code>：
        </p>
        <InstallCommand command="npx shadcn@latest add https://ui.orabit.net/r/uiora-skill.json" />
        <p className="s-body">也可以直接读取原始文件，或用 INSTRUCTIONS.md 让别的工具常驻规则：</p>
        <CodeBlock code={skillReadSnippet} />
        <p className="s-small">
          Skill 包含 SKILL.md（入口）、INSTRUCTIONS.md、checklist.md、components.md、
          design.md、motion.md、accessibility.md、responsive.md 与 copy.md。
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
