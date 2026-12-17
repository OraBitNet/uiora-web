import { componentItems } from "@/content/generated/registry";
import { buildPublicComponentMarkdown } from "@/content/public-context";

export const dynamic = "force-static";

const SITE = "https://ui.orabit.net";
const REGISTRY = "https://registry.orabit.net";

/** 整库 Markdown 单文件，供 agent 一次性载入全部组件上下文。 */
export function GET() {
  const parts: string[] = [
    "# uiora",
    "",
    "> uiora is a React component library distributed as a shadcn registry. Component source is copied into your project; styles use CSS Modules and semantic tokens with no style runtime. Motion is the only animation runtime, and each component declares its Radix and icon dependencies in the registry.",
    "",
    "## Getting started",
    "",
    `- Docs: ${SITE}/docs`,
    `- Theming and tokens: ${SITE}/docs/theming`,
    `- Accessibility: ${SITE}/docs/accessibility`,
    `- Migrating from shadcn/ui: ${SITE}/docs/migrate-from-shadcn`,
    `- Migration skill: ${SITE}/skills/migrate-from-shadcn/SKILL.md`,
    `- Machine-readable index: ${REGISTRY}/r/registry.json`,
    `- Catalog with keywords: ${REGISTRY}/r/catalog.json`,
    "",
    "Install any component with `npx shadcn@latest add @uiora/<name>`.",
    "",
  ];

  // free 项输出完整文档；Pro 项只输出元数据，源码永远不会进入公开全文。
  for (const item of componentItems) {
    parts.push(buildPublicComponentMarkdown(item, "en"), "", "---", "");
  }

  return new Response(parts.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
