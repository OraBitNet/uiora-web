import { isSkillName, readSkill, SKILL_NAMES, skillFiles } from "@/content/skill";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SKILL_NAMES.flatMap((name) =>
    skillFiles(name).map((file) => ({ slug: [name, ...file.split("/")] })),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug: [name, ...parts] } = await params;
  const file = parts.join("/");
  if (!isSkillName(name) || !skillFiles(name).includes(file)) {
    return new Response("Not found", { status: 404 });
  }

  const { files, contentHash } = await readSkill(name);
  const mimeType = file.endsWith(".mjs") ? "text/javascript" : "text/markdown";
  return new Response(files.get(file), {
    headers: {
      "content-type": `${mimeType}; charset=utf-8`,
      "x-uiora-skill-hash": contentHash,
      "x-uiora-skill-name": name,
    },
  });
}
