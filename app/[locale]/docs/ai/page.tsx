import type { Metadata } from "next";
import Link from "next/link";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import { InstallCommand } from "@/components/site/code-block";
import { McpInstall } from "@/components/site/mcp-install";
import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { MCP_URL, registryItemUrl, siteUrl } from "@/lib/config";
import { FallbackNotice } from "@/components/site/fallback-notice";
import { SourceLanguage } from "@/components/site/source-language";
import { localePath } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { localeFromPageParams } from "@/lib/i18n/page";
import { translatorFor } from "@/lib/i18n/server";

const SITE = siteUrl();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  return pageMetadata(locale, "/docs/ai", {
    title: t("pages.aiTitle"),
    description: t("pages.aiDescription"),
  });
}

const TOC = [
  { id: "mcp", label: "MCP 服务器" },
  { id: "mcp-install", label: "安装 MCP" },
  { id: "access", label: "验证连接" },
  { id: "skills-over-mcp", label: "Skills over MCP" },
  { id: "skill", label: "Agent Skill" },
  { id: "migration-skill", label: "迁移 Skill" },
  { id: "context", label: "可读上下文" },
  { id: "prompt", label: "试一条提示词" },
];

const skillReadSnippet = `# 直接读取入口文件，或把始终生效的规则贴进 AGENTS.md / CLAUDE.md
${SITE}/skills/uiora/SKILL.md
${SITE}/skills/uiora/INSTRUCTIONS.md

# 迁移 Skill
${SITE}/skills/migrate-from-shadcn/SKILL.md
${SITE}/skills/migrate-from-shadcn/component-mapping.md`;

const promptSnippet = `用 uiora 做一个设置页：通过 uiora MCP 找到
资料表单、通知开关和删除操作对应的组件，用 shadcn CLI 安装，
并在浅色与深色主题下各检查一遍。`;

export default async function AiDocsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeFromPageParams(params);
  return (
    <DocsShell toc={TOC}>
      <FallbackNotice locale={locale} />
      <SourceLanguage locale={locale}>
      <div className="s-page-head">
        <h1 className="s-h1">AI 与 MCP</h1>
        <p className="s-lede">
          通过只读 MCP 检索组件、阅读用法并生成安装命令。需要选型规则或迁移指南时，
          可以让客户端按需读取 Skill，也可以用 shadcn CLI 把完整文件安装到项目中。
        </p>
      </div>

      <DocSection id="mcp" title="MCP 服务器">
        <p className="s-body">
          公开地址为 <code>{MCP_URL}</code>。客户端需要支持 MCP 2026-07-28 和 Streamable HTTP。
          每个请求独立处理，直接连接即可使用。
        </p>

        <h3 className="s-example-title s-mcp-install-title" id="mcp-install">
          安装到你的 Agent
        </h3>
        <p className="s-body">
          选择客户端查看接入方式。请先确认客户端版本支持上述协议。也可以直接使用下方的
          <a href="#skill">本地 Skill 安装包</a>和<a href="#context">文本索引</a>。
        </p>
        <McpInstall />

        <p className="s-body">服务器提供五个只读工具。</p>
        <ul className="s-body">
          <li>
            <code>search_components</code>：按意图检索组件，例如「确认破坏性操作」。
          </li>
          <li>
            <code>list_components</code> 按 <code>kind</code> 浏览组件、区块、屏幕和 AI。
            可选值为 <code>component</code>、<code>block</code>、<code>screen</code> 和 <code>ai</code>。
            原先用 <code>category</code> 查询的主题词请传给 <code>search_components</code> 的 <code>query</code>。
          </li>
          <li>
            <code>get_component</code>：读取单个组件的说明、Props、可访问性、动效、
            响应式、性能与 AI 说明。
          </li>
          <li>
            <code>get_install_command</code> 将多个条目拼成一条 shadcn 安装命令。基础文件和工具库也可按安装名查询和安装。
          </li>
          <li>
            <code>get_changelog</code>：返回结构化更新记录，包含
            <code> id </code>（日期）、<code>contentHash</code>、<code>changedFiles</code>、
            <code>summary</code> 与逐条 changes。
          </li>
        </ul>
      </DocSection>

      <DocSection id="access" title="验证连接">
        <p className="s-body">
          在终端运行以下命令，检查 <code>server/discover</code> 返回的协议版本、工具和扩展。
          每次请求都需要在 HTTP 头和 <code>params._meta</code> 中声明相同的协议版本。
        </p>
        <CodeBlock
          language="bash"
          code={`curl -X POST ${MCP_URL} \\
  -H 'Content-Type: application/json' \\
  -H 'Accept: application/json, text/event-stream' \\
  -H 'MCP-Protocol-Version: 2026-07-28' \\
  -H 'Mcp-Method: server/discover' \\
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "server/discover",
    "params": {
      "_meta": {
        "io.modelcontextprotocol/protocolVersion": "2026-07-28",
        "io.modelcontextprotocol/clientCapabilities": {}
      }
    }
  }'`}
        />
        <p className="s-body">
          调用 <code>tools/call</code> 时将 <code>Mcp-Method</code> 改为对应方法，
          并把 <code>Mcp-Name</code> 设为工具名。首次安装组件请先
          <Link href={localePath(locale, "/docs#registry")}>
            登记 @uiora 并安装 foundation
          </Link>
        </p>
      </DocSection>

      <DocSection id="skills-over-mcp" title="Skills over MCP">
        <p className="s-body">
          支持 <code>io.modelcontextprotocol/skills</code> 的客户端可以按需读取分册。
          <code>server/discover</code> 的 <code>capabilities.extensions</code> 会列出这项扩展。
        </p>
        <ol className="s-list">
          <li>调用 <code>skills/list</code> 枚举 Skill，或用 <code>skills/get</code> 和入口 URI 查询单个 Skill。清单包含 frontmatter、每个文件的字节数和 SHA-256 摘要。</li>
          <li>通过 <code>resources/read</code> 读取清单中的文件。<code>params.uri</code> 与 <code>Mcp-Name</code> 使用相同的资源 URI。</li>
          <li>需要浏览目录时，用 <code>resources/directory/read</code> 传入目录 URI，例如 <code>skill://migrate-from-shadcn/scripts</code>。</li>
        </ol>
        <p className="s-body">
          <Link href="/skills/uiora/SKILL.md">组件选型与安装</Link>使用 <code>skill://uiora/SKILL.md</code>。
          <Link href="/skills/migrate-from-shadcn/SKILL.md">迁移指南</Link>使用 <code>skill://migrate-from-shadcn/SKILL.md</code>。
        </p>
        <p className="s-small">
          <code>resources/list</code> 也会列出两个入口。已安装到项目时优先读取本地文件。
          入口中的 <code>contentHash</code> 对应整包版本，可与安装包或原文的
          <code> x-uiora-skill-hash </code> 响应头比对。
        </p>
      </DocSection>

      <DocSection id="skill" title="Agent Skill">
        <p className="s-body">
          安装到项目内，agent 打开就会读到。用 shadcn CLI 一条命令即可，会落到
          <code> .claude/skills/uiora/ </code>：
        </p>
        <InstallCommand command={`npx shadcn@latest add ${SITE}/r/uiora-skill.json`} />
        <p className="s-body">
          其他工具的落点：Claude Code 用 <code>.claude/skills/uiora/</code>（或用户级
          <code> ~/.claude/skills/uiora/</code>）；Codex 把 <code>INSTRUCTIONS.md</code>
          贴进项目 <code>AGENTS.md</code> 或 <code>~/.codex/AGENTS.md</code>，完整 Skill
          也可放到 <code>~/.codex/skills/uiora/</code>；Cursor 写入
          <code> .cursor/rules/uiora.mdc</code>。也可以直接读取原始文件：
        </p>
        <CodeBlock code={skillReadSnippet} filename="Skill 原文" language="text" />
        <p className="s-small">
          Skill 包含 SKILL.md（入口）、INSTRUCTIONS.md、checklist.md、components.md、
          design.md、motion.md、accessibility.md、responsive.md 与 copy.md。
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
        <InstallCommand command={`npx shadcn@latest add ${SITE}/r/migrate-from-shadcn-skill.json`} />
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
      </DocSection>

      <DocSection id="context" title="可读上下文">
        <p className="s-body">纯文本与 JSON，给 agent、检索与你自己的工具读取：</p>
        <ul className="s-body">
          <li>
            <Link href="/llms.txt">/llms.txt</Link>：四类可浏览条目的索引，附安装命令。
          </li>
          <li>
            <Link href="/llms-full.txt">/llms-full.txt</Link>：整库合并为一份 Markdown。
          </li>
          <li>
            <Link href="/llms-small.txt">/llms-small.txt</Link>：每个可浏览条目一行的概览版。
          </li>
          <li>
            <Link href={registryItemUrl("registry")}>/r/registry.json</Link>：shadcn registry 索引。
          </li>
          <li>
            <Link href={registryItemUrl("catalog")}>/r/catalog.json</Link>：包含 kind、双语说明、依赖和接入契约的条目目录。
          </li>
          <li>
            详情页地址后加 <code>/markdown</code> 即可读取原文。组件与 AI 使用 <code>/components/</code>，
            区块使用 <code>/blocks/</code>，屏幕使用 <code>/screens/</code>。
          </li>
        </ul>
      </DocSection>

      <DocSection id="prompt" title="试一条提示词">
        <p className="s-body">点名要做的事，而不是具体的标签。agent 会先检索 uiora，再动手写。</p>
        <CodeBlock code={promptSnippet} filename="提示词" language="text" />
        <p className="s-small">
          组件清单仍以 registry 为准：
          <Link href={localePath(locale, "/components")}>浏览组件</Link>，或看
          <Link href={localePath(locale, "/docs")}> 安装指南</Link>。
        </p>
      </DocSection>
      </SourceLanguage>
    </DocsShell>
  );
}
