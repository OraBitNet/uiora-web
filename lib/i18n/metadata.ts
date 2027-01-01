import type { Metadata } from "next";
import { localizedPublicationState } from "@/content/i18n/publication";
import { siteUrl } from "@/lib/config";
import {
  LOCALE_CONFIG,
  alternateLanguages,
  localePath,
  type Locale,
} from "./config";

interface PageMetadataOptions {
  title: string;
  description: string;
}

export function pageMetadata(
  locale: Locale,
  path: string,
  {
    title,
    description,
  }: PageMetadataOptions,
): Metadata {
  const canonicalPath = localePath(locale, path);
  const publication = localizedPublicationState(path);
  const indexable = publication.indexable(locale);
  const published = publication.published;
  const languageAlternates = alternateLanguages(path, published);

  return {
    metadataBase: new URL(siteUrl()),
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      ...(indexable && published.length > 1
        ? { languages: languageAlternates }
        : {}),
    },
    openGraph: {
      type: "website",
      siteName: "uiora",
      locale: LOCALE_CONFIG[locale].openGraphLocale,
      alternateLocale: indexable
        ? published
            .filter((item) => item !== locale)
            .map((item) => LOCALE_CONFIG[item].openGraphLocale)
        : undefined,
      url: new URL(canonicalPath, siteUrl()).toString(),
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: indexable
      ? undefined
      : {
          index: false,
          follow: true,
        },
  };
}
