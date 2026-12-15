import { buildChangelogMarkdown } from "@/content/changelog";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildChangelogMarkdown(), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
