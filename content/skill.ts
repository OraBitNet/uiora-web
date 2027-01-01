import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { libraryKindSentence } from "./kind-counts.ts";

/** 仅发布清单内的文件。顺序也决定安装包的 contentHash。 */
const SKILLS = {
  uiora: {
    title: "uiora skill",
    description: "Agent skill for choosing and installing uiora components and applying design, motion, accessibility and responsive rules.",
    files: [
      "SKILL.md",
      "INSTRUCTIONS.md",
      "checklist.md",
      "design.md",
      "motion.md",
      "accessibility.md",
      "responsive.md",
      "components.md",
      "copy.md",
    ],
  },
  "migrate-from-shadcn": {
    title: "uiora migrate-from-shadcn skill",
    description: "Agent skill and CLI for migrating React projects from shadcn/ui and Tailwind to uiora.",
    files: [
      "SKILL.md",
      "component-mapping.md",
      "style-migration.md",
      "verify.md",
      "scripts/migrate-from-shadcn.mjs",
      "scripts/lib/shadcn-migration.mjs",
    ],
  },
};

export type SkillName = keyof typeof SKILLS;
export const SKILL_NAMES = Object.keys(SKILLS) as SkillName[];

export function isSkillName(value: string): value is SkillName {
  return Object.hasOwn(SKILLS, value);
}

export function skillFiles(name: SkillName): readonly string[] {
  return SKILLS[name].files;
}

const LIBRARY_COUNTS = `Current library: ${libraryKindSentence}.`;

function withLibraryCounts(
  name: SkillName,
  file: string,
  content: string,
) {
  if (name !== "uiora") return content;
  if (file === "SKILL.md" && content.includes("\n## Read the skill")) {
    return content.replace(
      "\n## Read the skill",
      `\n${LIBRARY_COUNTS}\n\n## Read the skill`,
    );
  }
  if (file === "components.md" && content.includes("\n## Selection guardrails")) {
    return content.replace(
      "\n## Selection guardrails",
      `\n${LIBRARY_COUNTS}\n\n## Selection guardrails`,
    );
  }
  return content;
}

/** 先对原始文件求包级哈希，再把标记放在 YAML 之后。MCP 按最终内容计算每个资源的摘要。 */
export async function readSkill(name: SkillName) {
  const entries = await Promise.all(skillFiles(name).map(async (file) => {
    const raw = await readFile(path.join(process.cwd(), "content", "skills", name, file), "utf8");
    const content = withLibraryCounts(name, file, raw);
    return [file, content] as const;
  }));
  const hash = createHash("sha256");
  for (const [file, content] of entries) hash.update(`${file}\n${content}\n`);
  const contentHash = hash.digest("hex");
  const files = new Map(entries);
  const entry = files.get("SKILL.md");
  const frontmatter = entry?.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  if (!entry || !frontmatter) throw new Error(`${name}/SKILL.md 缺少 YAML frontmatter`);
  const marker = `<!-- ${name}-skill contentHash=${contentHash} -->`;
  files.set("SKILL.md", `${frontmatter[0]}\n${marker}\n${entry.slice(frontmatter[0].length)}`);
  return { contentHash, files };
}

export async function skillPackage(name: SkillName) {
  const { contentHash, files } = await readSkill(name);
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: `${name}-skill`,
    type: "registry:file",
    title: SKILLS[name].title,
    description: SKILLS[name].description,
    contentHash,
    files: Array.from(files, ([file, content]) => ({
      path: `content/skills/${name}/${file}`,
      target: `.claude/skills/${name}/${file}`,
      type: "registry:file",
      content,
    })),
  };
  return Response.json(item, { headers: { "cache-control": "public, max-age=300" } });
}
