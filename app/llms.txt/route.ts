import { registry } from "@/content/generated/registry";
import { buildLlmsIndexLine } from "@/content/public-context";

export const dynamic = "force-static";

const SITE = "https://ui.orabit.net";
const REGISTRY = "https://registry.orabit.net";

export function GET() {
  const lines = [
    "# uiora",
    "",
    "> uiora 是以 shadcn registry 分发的 React 组件库：组件源码直接复制进项目，",
    "> 样式基于 CSS Modules 与语义 token，没有样式运行时；动效运行时只有 motion，",
    "> 各组件的 Radix / 图标依赖按需声明在 registry 中。",
    "",
    "## 文档",
    "",
    `- [安装](${SITE}/docs)`,
    `- [主题与 token](${SITE}/docs/theming)`,
    `- [可访问性](${SITE}/docs/accessibility)`,
    `- [从 shadcn 迁移](${SITE}/docs/migrate-from-shadcn)`,
    `- [迁移 Skill](${SITE}/skills/migrate-from-shadcn/SKILL.md)`,
    `- [registry 索引](${REGISTRY}/r/registry.json)`,
    `- [catalog（关键词）](${REGISTRY}/r/catalog.json)`,
    `- [整库 Markdown](${SITE}/llms-full.txt)`,
    `- [概览 Markdown](${SITE}/llms-small.txt)`,
    `- [MCP 服务器（远端只读）](${SITE}/api/mcp)`,
    "",
    "## 组件",
    "",
    ...registry.map((item) => buildLlmsIndexLine(item, SITE, REGISTRY)),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
