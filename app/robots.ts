import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";

const SITE = siteUrl();

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // 截图页只用于生成展示图，不需要被收录。
        disallow: ["/capture/", "/admin/", "/account/"],
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: ["/capture/", "/admin/", "/account/"],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
