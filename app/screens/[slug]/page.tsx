import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { LibraryDetail, libraryMetadata } from "@/components/site/library-detail";
import { getRegistryItem, libraryItems } from "@/content/generated/registry";

export function generateStaticParams() {
  return libraryItems.filter((item) => item.kind === "screen").map((item) => ({ slug: item.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  return libraryMetadata(item?.kind === "screen" ? item : undefined, "screen");
}

export default async function ScreenPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  if (item?.kind !== "screen") notFound();
  return <LibraryDetail item={item} kind="screen" />;
}
