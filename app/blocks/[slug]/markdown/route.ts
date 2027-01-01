import { buildBlockMarkdown } from "@/content/markdown";
import { getRegistryItem, libraryItems } from "@/content/generated/registry";

export const dynamic = "force-static";

export function generateStaticParams() {
  return libraryItems
    .filter((item) => item.kind === "block")
    .map((item) => ({ slug: item.name }));
}

/** 单个区块的 Markdown 视图，与区块页内容一致，供 agent 直接读取。 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const item = getRegistryItem(slug);

  if (item?.kind !== "block") {
    return new Response("Not found", { status: 404 });
  }

  return new Response(await buildBlockMarkdown(item, "en"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
