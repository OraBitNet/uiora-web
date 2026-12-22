/**
 * Skill 包读取
 * ---------------------------------------------------------------------------
 * /skills/*、MCP get_skill 与 /r/*-skill.json 三条出口共享同一份静态分册。
 *
 * 目前有两个 Skill：
 * - uiora：组件选型、安装、设计/动效/可访问性规则
 * - migrate-from-shadcn：从 shadcn/ui + Tailwind 迁到 uiora 的映射、样式与验收
 */
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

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
] as const;

export type SkillFile = (typeof SKILL_FILES)[number];

export const MIGRATION_SKILL_FILES = [
  "SKILL.md",
  "component-mapping.md",
  "style-migration.md",
  "verify.md",
] as const;

export type MigrationSkillFile = (typeof MIGRATION_SKILL_FILES)[number];

export const SKILL_NAMES = ["uiora", "migrate-from-shadcn"] as const;
export type SkillName = (typeof SKILL_NAMES)[number];

export const SKILL_ASSETS_BY_NAME: Record<SkillName, readonly string[]> = {
  uiora: [],
  "migrate-from-shadcn": [
    "scripts/migrate-from-shadcn.mjs",
    "scripts/lib/shadcn-migration.mjs",
  ],
};

const SKILL_FILES_BY_NAME: Record<SkillName, readonly string[]> = {
  uiora: SKILL_FILES,
  "migrate-from-shadcn": MIGRATION_SKILL_FILES,
};

const SKILL_ROOT = path.join(process.cwd(), "content", "skills");

export function isSkillName(value: string): value is SkillName {
  return (SKILL_NAMES as readonly string[]).includes(value);
}

export function skillFiles(name: SkillName): readonly string[] {
  return SKILL_FILES_BY_NAME[name];
}

export function isSkillFile(value: string, name: SkillName = "uiora"): boolean {
  return SKILL_FILES_BY_NAME[name].includes(value);
}

export function isSkillAsset(value: string, name: SkillName = "uiora"): boolean {
  return SKILL_ASSETS_BY_NAME[name].includes(value);
}

export interface SkillMeta {
  contentHash: string;
}

/** The hash covers the exact bytes served by every skill surface. */
export async function getSkillMeta(name: SkillName = "uiora"): Promise<SkillMeta> {
  const hash = createHash("sha256");
  for (const file of SKILL_FILES_BY_NAME[name]) {
    hash.update(`${file}\n`);
    hash.update(await readSkillFile(file, name));
    hash.update("\n");
  }
  for (const asset of SKILL_ASSETS_BY_NAME[name]) {
    hash.update(`${asset}\n`);
    hash.update(await readSkillAsset(asset, name));
    hash.update("\n");
  }
  return { contentHash: hash.digest("hex") };
}

/** Keep YAML frontmatter first so Claude can still parse the skill. */
export function withSkillMeta(
  content: string,
  meta: SkillMeta,
  name: SkillName = "uiora",
): string {
  const marker = `<!-- ${name}-skill contentHash=${meta.contentHash} -->`;
  if (!content.startsWith("---\n")) return `${marker}\n\n${content}`;
  const frontmatterEnd = content.indexOf("\n---\n", 4);
  if (frontmatterEnd === -1) return `${marker}\n\n${content}`;
  const insertAt = frontmatterEnd + 5;
  return `${content.slice(0, insertAt)}\n${marker}\n${content.slice(insertAt)}`;
}

export async function readSkillFile(
  file: string,
  name: SkillName = "uiora",
): Promise<string> {
  return readFile(path.join(SKILL_ROOT, name, file), "utf8");
}

export async function readSkillAsset(
  asset: string,
  name: SkillName = "uiora",
): Promise<string> {
  return readFile(path.join(SKILL_ROOT, name, asset), "utf8");
}
