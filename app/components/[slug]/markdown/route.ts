import { componentPageItems, getComponentPageItem } from "@/content/generated/registry";
import { buildPublicComponentMarkdown } from "@/content/public-context";

export const dynamic = "force-static";

export function generateStaticParams() {
  return componentPageItems.map((item) => ({ slug: item.name }));
}

/** 单个组件的 Markdown 视图，供 agent 直接读取；与详情页「复制页面」内容一致。 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const item = getComponentPageItem(slug);

  if (!item) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(await buildPublicComponentMarkdown(item, "en"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
