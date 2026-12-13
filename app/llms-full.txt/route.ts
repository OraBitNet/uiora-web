import { buildComponentMarkdown } from "@/content/markdown";
import { componentItems } from "@/content/generated/registry";

export const dynamic = "force-static";

const SITE = "https://ui.orabit.net";
const REGISTRY = "https://registry.orabit.net";

/** 整库 Markdown 单文件，供 agent 一次性载入全部组件上下文。 */
export function GET() {
  const parts: string[] = [
    "# uiora",
    "",
    "> uiora is a React component library distributed as a shadcn registry. Component source is copied into your project; there is no runtime dependency. Styles use CSS Modules and semantic tokens.",
    "",
    "## Getting started",
    "",
    `- Docs: ${SITE}/docs`,
    `- Theming and tokens: ${SITE}/docs/theming`,
    `- Accessibility: ${SITE}/docs/accessibility`,
    `- Machine-readable index: ${REGISTRY}/r/registry.json`,
    `- Catalog with keywords: ${REGISTRY}/r/catalog.json`,
    "",
    "Install any component with `npx shadcn@latest add @uiora/<name>`.",
    "",
  ];

  for (const item of componentItems) {
    parts.push(buildComponentMarkdown(item, "en"), "", "---", "");
  }

  return new Response(parts.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
