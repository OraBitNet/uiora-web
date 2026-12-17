import { getSkillMeta, readSkillFile, SKILL_FILES, withSkillMeta } from "@/content/skill";

export const dynamic = "force-static";

/**
 * uiora skill 的 shadcn registry item。
 * ---------------------------------------------------------------------------
 * 免费组件分发已经交给 registry.orabit.net；只有这个端点仍由站点生成，
 * 因为它需要按站点当前的 tier 过滤结果拼装完整 Skill 包。
 */
async function buildSkillItem() {
  const meta = await getSkillMeta();
  const files = await Promise.all(
    SKILL_FILES.map(async (file) => {
      const content = await readSkillFile(file);
      return {
        path: `content/skills/uiora/${file}`,
        target: `.claude/skills/uiora/${file}`,
        type: "registry:file" as const,
        content: file === "SKILL.md" ? withSkillMeta(content, meta) : content,
      };
    }),
  );

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "uiora-skill",
    type: "registry:file",
    title: "uiora skill",
    version: meta.version,
    contentHash: meta.contentHash,
    description:
      "Agent skill for uiora: when to reach for it, how to install components, and the design, motion, accessibility, and responsive rules to keep.",
    files,
  };
}

export async function GET() {
  return Response.json(await buildSkillItem(), {
    headers: { "cache-control": "public, max-age=300" },
  });
}
