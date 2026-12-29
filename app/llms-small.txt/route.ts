import { siteUrl } from "@/lib/config";
import { libraryLinks, librarySections, buildLlmsSmallLine } from "@/content/public-context";

export const dynamic = "force-static";

const SITE = siteUrl();

/** 概览版 Markdown：每个组件一行，适合小上下文窗口快速了解全部条目。 */
export function GET() {
  const lines: string[] = [
    "# uiora",
    "",
    "> React component library distributed as a shadcn registry: copy-in source, CSS Modules and semantic tokens with no style runtime; motion is the only animation runtime, and per-component Radix/icon dependencies are declared in the registry.",
    "",
    `Docs: ${SITE}/docs`,
    `AI and MCP: ${SITE}/docs/ai`,
    ...libraryLinks(),
    "",
    `Full context: ${SITE}/llms-full.txt`,
    "",
    ...librarySections(buildLlmsSmallLine),
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
