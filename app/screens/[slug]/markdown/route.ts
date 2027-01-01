import { buildScreenMarkdown } from "@/content/markdown";
import { getRegistryItem, libraryItems } from "@/content/generated/registry";

export const dynamic = "force-static";

export function generateStaticParams() {
  return libraryItems
    .filter((item) => item.kind === "screen")
    .map((item) => ({ slug: item.name }));
}

/** 单个屏幕的 Markdown 视图，与屏幕页内容一致，供 agent 直接读取。 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const item = getRegistryItem(slug);

  if (item?.kind !== "screen") {
    return new Response("Not found", { status: 404 });
  }

  return new Response(await buildScreenMarkdown(item, "en"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
