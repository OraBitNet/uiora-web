import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { LibraryDetail, libraryMetadata } from "@/components/site/library-detail";
import { getRegistryItem, libraryItems } from "@/content/generated/registry";
import { localeFromPageParams } from "@/lib/i18n/page";

export function generateStaticParams() {
  return libraryItems.filter((item) => item.kind === "screen").map((item) => ({ slug: item.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await localeFromPageParams(params);
  const item = getRegistryItem(slug);
  return libraryMetadata(item?.kind === "screen" ? item : undefined, locale);
}

export default async function ScreenPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const locale = await localeFromPageParams(params);
  const item = getRegistryItem(slug);
  if (item?.kind !== "screen") notFound();
  return <LibraryDetail item={item} kind="screen" locale={locale} />;
}
