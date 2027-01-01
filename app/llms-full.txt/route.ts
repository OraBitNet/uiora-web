import type { RegistryItem } from "@/content/generated/registry";
import { libraryItems } from "@/content/generated/registry";
import { siteUrl } from "@/lib/config";
import { buildPublicComponentMarkdown, libraryLinks, librarySections } from "@/content/public-context";

export const dynamic = "force-static";

const SITE = siteUrl();

/** 把单页标题嵌入类型章节，代码块中的 Markdown 示例保持原样。 */
async function itemSection(item: RegistryItem) {
  const lines = (await buildPublicComponentMarkdown(item, "en")).split("\n");
  let inCode = false;
  const section = lines.map((line) => {
    if (line.startsWith("```")) inCode = !inCode;
    if (!inCode && (line.startsWith("# ") || line.startsWith("## "))) return `##${line}`;
    return line;
  });
  return [...section, "", "---", ""].join("\n");
}

export async function GET() {
  const sections = new Map(
    await Promise.all(
      libraryItems.map(async (item) => [item.name, await itemSection(item)] as const),
    ),
  );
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
    ...libraryLinks(),
    "",
    ...librarySections((item) => sections.get(item.name) ?? ""),
  ];

  return new Response(parts.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
