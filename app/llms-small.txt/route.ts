import { componentItems } from "@/content/generated/registry";
import { buildLlmsSmallLine } from "@/content/public-context";

export const dynamic = "force-static";

const SITE = "https://ui.orabit.net";
const REGISTRY = "https://registry.orabit.net";

/** 概览版 Markdown：每个组件一行，适合小上下文窗口快速了解全部条目。 */
export function GET() {
  const lines: string[] = [
    "# uiora",
    "",
    "> React component library distributed as a shadcn registry: copy-in source, CSS Modules and semantic tokens with no style runtime; motion is the only animation runtime, and per-component Radix/icon dependencies are declared in the registry.",
    "",
    `Docs: ${SITE}/docs`,
    `Migrating from shadcn/ui: ${SITE}/docs/migrate-from-shadcn`,
    `Migration skill: ${SITE}/skills/migrate-from-shadcn/SKILL.md`,
    `Registry index: ${REGISTRY}/r/registry.json`,
    `Catalog: ${REGISTRY}/r/catalog.json`,
    `Full context: ${SITE}/llms-full.txt`,
    "",
    "## Components",
    "",
  ];

  for (const item of componentItems) {
    lines.push(buildLlmsSmallLine(item));
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
