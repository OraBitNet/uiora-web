import { readFile } from "node:fs/promises";
import path from "node:path";
import { buildCatalog } from "@/content/catalog";
import { getRegistryItem, registry } from "@/registry/registry";

export const dynamic = "force-dynamic";

const REGISTRY_ROOT = path.join(process.cwd(), "registry");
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

/** 把 Skill 包打包成 shadcn registry item，安装到用户项目的 .claude/skills/uiora/。 */
async function buildSkillItem() {
  const files = await Promise.all(
    SKILL_FILES.map(async (file) => ({
      path: `content/skills/uiora/${file}`,
      target: `.claude/skills/uiora/${file}`,
      type: "registry:file" as const,
      content: await readFile(path.join(SKILL_DIR, file), "utf8"),
    })),
  );

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "uiora-skill",
    type: "registry:file",
    title: "uiora skill",
    description:
      "Agent skill for uiora: when to reach for it, how to install components, and the design, motion, accessibility, and responsive rules to keep.",
    files,
  };
}

async function inlineFiles(item: NonNullable<ReturnType<typeof getRegistryItem>>) {
  return Promise.all(
    item.files.map(async (file) => ({
      path: file.path,
      target: file.target,
      type: file.type,
      content: await readFile(
        path.join(REGISTRY_ROOT, file.path.replace(/^registry[\\/]/, "")),
        "utf8",
      ),
    })),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name: raw } = await params;
  const name = raw.replace(/\.json$/, "");

  if (name === "registry") {
    return Response.json({
      name: "uiora",
      homepage: "https://ui.orabit.net",
      items: registry.map((item) => ({
        name: item.name,
        type: item.type,
        title: item.title,
        description: item.description,
        dependencies: item.dependencies,
        registryDependencies: item.registryDependencies,
        files: item.files.map((file) => ({ path: file.path, target: file.target, type: file.type })),
      })),
    });
  }

  if (name === "catalog") {
    return Response.json(buildCatalog());
  }

  if (name === "uiora-skill") {
    return Response.json(await buildSkillItem());
  }

  const item = getRegistryItem(name);
  if (!item) {
    return Response.json({ error: `Unknown item: ${name}` }, { status: 404 });
  }

  return Response.json({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    dependencies: item.dependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
    files: await inlineFiles(item),
  });
}
