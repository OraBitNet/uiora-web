import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { LibraryDetail, libraryMetadata } from "@/components/site/library-detail";
import { getRegistryItem, libraryItems } from "@/content/generated/registry";

export function generateStaticParams() {
  return libraryItems.filter((item) => item.kind === "block").map((item) => ({ slug: item.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  return libraryMetadata(item?.kind === "block" ? item : undefined, "block");
}

export default async function BlockPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  if (item?.kind !== "block") notFound();
  return <LibraryDetail item={item} kind="block" />;
}
