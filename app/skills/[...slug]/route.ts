import {
  getSkillMeta,
  isSkillFile,
  isSkillName,
  readSkillFile,
  SKILL_NAMES,
  skillFiles,
  withSkillMeta,
} from "@/content/skill";

export const dynamic = "force-static";

export function generateStaticParams() {
  return SKILL_NAMES.flatMap((skill) =>
    skillFiles(skill).map((file) => ({ slug: [skill, file] })),
  );
}

/** 原始 Skill 文件，可直接读取或粘贴进 AGENTS.md / CLAUDE.md。 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;

  if (
    slug.length !== 2 ||
    !isSkillName(slug[0]) ||
    !isSkillFile(slug[1], slug[0])
  ) {
    return new Response("Not found", { status: 404 });
  }

  const skill = slug[0];
  const file = slug[1];
  const content = await readSkillFile(file, skill);
  const meta = await getSkillMeta(skill);
  return new Response(file === "SKILL.md" ? withSkillMeta(content, meta, skill) : content, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "x-uiora-skill-version": meta.version,
      "x-uiora-skill-hash": meta.contentHash,
      "x-uiora-skill-name": skill,
    },
  });
}
