import type { Metadata } from "next";
import { LibraryCatalog } from "@/components/site/library-catalog";
import { pageMetadata } from "@/lib/i18n/metadata";
import { localeFromPageParams } from "@/lib/i18n/page";
import { translatorFor } from "@/lib/i18n/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  return pageMetadata(locale, "/blocks", {
    title: t("pages.blocksTitle"),
    description: t("pages.blocksDescription"),
  });
}

export default async function BlocksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeFromPageParams(params);
  return <LibraryCatalog kind="block" locale={locale} />;
}
