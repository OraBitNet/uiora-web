import type { MetadataRoute } from "next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ui.orabit.net";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 截图页只用于生成展示图，不需要被收录。
      disallow: ["/capture/"],
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}