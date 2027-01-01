import type { MetadataRoute } from "next";
import { readReleases } from "@/content/changelog";
import { componentPageItems } from "@/content/generated/registry";
import { localizedPublicationState } from "@/content/i18n/publication";
import { itemDocPath } from "@/content/library";
import { libraryItems } from "@/content/generated/registry";
import { siteUrl } from "@/lib/config";
import { LOCALES, alternateLanguages, localePath } from "@/lib/i18n/config";

const SITE = siteUrl();
const LAST_MODIFIED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const basePages = [
    "/",
    "/components",
    "/blocks",
    "/screens",
    "/design",
    "/docs",
    "/docs/introduction",
    "/docs/motion",
    "/docs/theming",
    "/docs/accessibility",
    "/docs/ai",
    "/changelog",
  ];
  const releases = readReleases();
  const items = libraryItems.map(itemDocPath);
  const componentHistories = componentPageItems.map(
    (item) => `/components/${item.name}/changelog`,
  );
  const paths = [
    ...basePages,
    ...releases.map((release) => `/changelog/${release.id}`),
    ...items,
    ...componentHistories,
  ];

  return paths.flatMap((path) => {
    const publication = localizedPublicationState(path);
    return LOCALES.filter((locale) => publication.indexable(locale)).map(
      (locale) => ({
        url: `${SITE}${localePath(locale, path)}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "monthly" as const,
        priority:
          path === "/"
            ? 1
            : path.startsWith("/components/") ||
                path.startsWith("/blocks/") ||
                path.startsWith("/screens/")
              ? 0.6
              : 0.8,
        alternates: {
          languages: alternateLanguages(path, publication.published),
        },
      }),
    );
  });
}
