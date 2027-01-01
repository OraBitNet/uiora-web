import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExamples } from "@/components/site/examples";
import { PreviewHints } from "@/components/site/preview-hints";
import { RemotePreview } from "@/components/site/remote-preview";
import { getRegistryItem } from "@/content/generated/registry";

export const metadata: Metadata = {
  title: "独立预览",
  description: "UIOra 组件和区块交互演示",
  robots: { index: false, follow: false },
};

export default async function FramePage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ demo?: string | string[] }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  if (!item || (item.type !== "registry:ui" && item.type !== "registry:block")) notFound();

  const { demo } = await searchParams;
  const examples = item.type === "registry:ui" ? getExamples(slug) : undefined;
  const selected = typeof demo === "string" ? demo : examples?.[0]?.demo ?? "Default";
  const example = examples?.find((entry) => entry.demo === selected);
  const canvas = example?.canvas;
  const autoHeight = item.preview?.strategy === "isolated";
  return (
    <main
      className={canvas ? "s-frame-page s-chart-canvas" : "s-frame-page"}
      data-kind={item.kind}
      data-preview-strategy={item.preview?.strategy ?? "inline"}
      data-fit-canvas={example?.shell && canvas ? item.preview?.strategy : undefined}
      data-auto-height={autoHeight ? "" : undefined}
      data-bleed={slug === "ink-fluid" ? "" : undefined}
    >
      <PreviewHints preview={item.preview} />
      <RemotePreview entry={slug} preview={item.preview} demo={selected} />
    </main>
  );
}
