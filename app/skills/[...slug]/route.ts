import { isSkillFile, readSkillFile, SKILL_FILES } from "@/content/skill";

export const dynamic = "force-static";

export function generateStaticParams() {
  return SKILL_FILES.map((file) => ({ slug: ["uiora", file] }));
}

/** 原始 Skill 文件，可直接读取或粘贴进 AGENTS.md / CLAUDE.md。 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;

  if (slug.length !== 2 || slug[0] !== "uiora" || !isSkillFile(slug[1])) {
    return new Response("Not found", { status: 404 });
  }

  const content = await readSkillFile(slug[1]);
  return new Response(content, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
