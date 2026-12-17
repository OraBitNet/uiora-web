/**
 * Skill 包读取
 * ---------------------------------------------------------------------------
 * Skill 的静态分册只描述 free 能力；Pro 条目仅在 components.md 末尾以元数据
 * 追加，pro.md 只讲授权与 401 重试，不含源码。这样 /skills/uiora/*、MCP
 * get_skill 与 /r/uiora-skill.json 三条出口共享同一份 tier 分支，不会把 Pro
 * 源码带进包。
 */
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { registry, registryVersion } from "@/content/generated/registry";

export const SKILL_FILES = [
  "SKILL.md",
  "INSTRUCTIONS.md",
  "checklist.md",
  "design.md",
  "motion.md",
  "accessibility.md",
  "responsive.md",
  "components.md",
  "copy.md",
  "pro.md",
] as const;

export type SkillFile = (typeof SKILL_FILES)[number];

const SKILL_DIR = path.join(process.cwd(), "content", "skills", "uiora");

export function isSkillFile(value: string): value is SkillFile {
  return (SKILL_FILES as readonly string[]).includes(value);
}

export interface SkillMeta {
  version: string;
  contentHash: string;
}

/** Version and hash cover the exact bytes served by every skill surface. */
export async function getSkillMeta(): Promise<SkillMeta> {
  const hash = createHash("sha256");
  for (const file of SKILL_FILES) {
    hash.update(`${file}\n`);
    hash.update(await readSkillFile(file));
    hash.update("\n");
  }
  return { version: registryVersion, contentHash: hash.digest("hex") };
}

/** Keep YAML frontmatter first so Claude can still parse the skill. */
export function withSkillMeta(content: string, meta: SkillMeta): string {
  const marker = `<!-- uiora-skill version=${meta.version} contentHash=${meta.contentHash} -->`;
  if (!content.startsWith("---\n")) return `${marker}\n\n${content}`;
  const frontmatterEnd = content.indexOf("\n---\n", 4);
  if (frontmatterEnd === -1) return `${marker}\n\n${content}`;
  const insertAt = frontmatterEnd + 5;
  return `${content.slice(0, insertAt)}\n${marker}\n${content.slice(insertAt)}`;
}

function buildProComponentsSection(): string {
  const proItems = registry.filter((item) => item.tier === "pro");
  if (proItems.length === 0) return "";

  return [
    "",
    "## Pro components",
    "",
    "These items are delivered through the private `@uiora-pro` registry. Source is never included in this skill; create a token in the account area and configure the registry first.",
    "",
    ...proItems.map(
      (item) =>
        `- \`${item.name}\` — ${item.description} (install: \`npx shadcn@latest add @uiora-pro/${item.name}\`)`,
    ),
    "",
  ].join("\n");
}

export async function readSkillFile(file: SkillFile): Promise<string> {
  const content = await readFile(path.join(SKILL_DIR, file), "utf8");
  return file === "components.md" ? `${content}${buildProComponentsSection()}` : content;
}
