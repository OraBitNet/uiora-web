import type { MetadataRoute } from "next";
import { componentItems } from "@/content/generated/registry";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ui.orabit.net";
const LAST_MODIFIED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/components",
    "/design",
    "/docs",
    "/docs/motion",
    "/docs/theming",
    "/docs/accessibility",
    "/docs/ai",
  ];

  return [...pages, ...componentItems.map((item) => `/components/${item.name}`)].map(
    (path) => ({
      url: `${SITE}${path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: path === "/" ? 1 : path.startsWith("/components/") ? 0.6 : 0.8,
    }),
  );
}
