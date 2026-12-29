import type { RegistryItem } from "@/content/generated/registry";
import { buildPublicComponentMarkdown, librarySections } from "@/content/public-context";

export const dynamic = "force-static";

const SITE = "https://ui.orabit.net";
const REGISTRY = "https://registry.orabit.net";

/** 把单页标题嵌入类型章节，代码块中的 Markdown 示例保持原样。 */
function itemSection(item: RegistryItem) {
  const lines = buildPublicComponentMarkdown(item, "en").split("\n");
  let inCode = false;
  const section = lines.map((line) => {
    if (line.startsWith("```")) inCode = !inCode;
    if (!inCode && (line.startsWith("# ") || line.startsWith("## "))) return `##${line}`;
    return line;
  });
  return [...section, "", "---", ""].join("\n");
}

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
    `- AI and MCP: ${SITE}/docs/ai`,
    `- Migration skill: ${SITE}/skills/migrate-from-shadcn/SKILL.md`,
    `- Machine-readable index: ${REGISTRY}/r/registry.json`,
    `- Catalog: ${REGISTRY}/r/catalog.json`,
    "",
    "Install any component with `npx shadcn@latest add @uiora/<name>`.",
    "",
    ...librarySections(itemSection),
  ];

  return new Response(parts.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
