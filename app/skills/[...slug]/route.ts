import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

const SKILL_DIR = path.join(process.cwd(), "content", "skills", "uiora");
const SKILL_FILES = [
  "SKILL.md",
  "INSTRUCTIONS.md",
  "checklist.md",
  "design.md",
  "motion.md",
  "accessibility.md",
  "responsive.md",
  "components.md",
  "copy.md",
];

export function generateStaticParams() {
  return SKILL_FILES.map((file) => ({ slug: ["uiora", file] }));
}

/** 原始 Skill 文件，可直接读取或粘贴进 AGENTS.md / CLAUDE.md。 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;

  if (slug.length !== 2 || slug[0] !== "uiora" || !SKILL_FILES.includes(slug[1])) {
    return new Response("Not found", { status: 404 });
  }

  const content = await readFile(path.join(SKILL_DIR, slug[1]), "utf8");
  return new Response(content, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
