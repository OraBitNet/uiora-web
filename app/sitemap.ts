import type { MetadataRoute } from "next";
import { readReleases } from "@/content/changelog";
import { libraryItems } from "@/content/generated/registry";
import { siteUrl } from "@/lib/config";

const SITE = siteUrl();
const LAST_MODIFIED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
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
    "/docs/migrate-from-shadcn",
    "/docs/ai",
    "/changelog",
  ];
  const releases = readReleases();
  const items = libraryItems.map((item) => {
    const base = item.kind === "block" ? "/blocks" : item.kind === "screen" ? "/screens" : "/components";
    return `${base}/${item.name}`;
  });

  return [
    ...pages,
    ...releases.map((release) => `/changelog/${release.version}`),
    ...items,
  ].map((path) => ({
    url: `${SITE}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/components/") || path.startsWith("/blocks/") || path.startsWith("/screens/") ? 0.6 : 0.8,
  }));
}
