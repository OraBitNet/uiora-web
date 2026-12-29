import { siteUrl } from "@/lib/config";
import { libraryLinks, librarySections, buildLlmsIndexLine } from "@/content/public-context";

export const dynamic = "force-static";

const SITE = siteUrl();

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
    `- [AI 与 MCP](${SITE}/docs/ai)`,
    `- [整库 Markdown](${SITE}/llms-full.txt)`,
    `- [概览 Markdown](${SITE}/llms-small.txt)`,
    ...libraryLinks(),
    "",
    ...librarySections(buildLlmsIndexLine, "zh"),
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
