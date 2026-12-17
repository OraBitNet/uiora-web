import {
  getSkillMeta,
  MIGRATION_SKILL_FILES,
  readSkillAsset,
  readSkillFile,
  SKILL_ASSETS_BY_NAME,
  withSkillMeta,
} from "@/content/skill";

export const dynamic = "force-static";

/**
 * migrate-from-shadcn Skill 的 shadcn registry item。
 * ---------------------------------------------------------------------------
 * 入口分册与 CLI 一起安装到 .claude/skills/migrate-from-shadcn/；脚本是
 * 机械替换工具，Markdown 分册负责映射、样式迁移与验收。
 */
async function buildSkillItem() {
  const meta = await getSkillMeta("migrate-from-shadcn");
  const files = await Promise.all([
    ...MIGRATION_SKILL_FILES.map(async (file) => {
      const content = await readSkillFile(file, "migrate-from-shadcn");
      return {
        path: `content/skills/migrate-from-shadcn/${file}`,
        target: `.claude/skills/migrate-from-shadcn/${file}`,
        type: "registry:file" as const,
        content: file === "SKILL.md" ? withSkillMeta(content, meta, "migrate-from-shadcn") : content,
      };
    }),
    ...SKILL_ASSETS_BY_NAME["migrate-from-shadcn"].map(async (asset) => ({
      path: `content/skills/migrate-from-shadcn/${asset}`,
      target: `.claude/skills/migrate-from-shadcn/${asset}`,
      type: "registry:file" as const,
      content: await readSkillAsset(asset, "migrate-from-shadcn"),
    })),
  ]);

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "migrate-from-shadcn-skill",
    type: "registry:file",
    title: "uiora migrate-from-shadcn skill",
    version: meta.version,
    contentHash: meta.contentHash,
    description:
      "Agent skill and CLI for migrating a React project from shadcn/ui + Tailwind to uiora: component mapping, style/token migration, incremental rollout, and verification.",
    files,
  };
}

export async function GET() {
  return Response.json(await buildSkillItem(), {
    headers: { "cache-control": "public, max-age=300" },
  });
}
