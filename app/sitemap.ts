import type { MetadataRoute } from "next";
import { readReleases } from "@/content/changelog";
import { componentItems } from "@/content/generated/registry";
import { siteUrl } from "@/lib/config";

const SITE = siteUrl();
const LAST_MODIFIED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/components",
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

  return [
    ...pages,
    ...releases.map((release) => `/changelog/${release.version}`),
    ...componentItems.map((item) => `/components/${item.name}`),
  ].map((path) => ({
    url: `${SITE}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/components/") ? 0.6 : 0.8,
  }));
}
