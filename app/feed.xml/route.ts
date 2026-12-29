import { ACTION_LABEL, TYPE_LABEL, readReleases } from "@/content/changelog";
import { siteUrl } from "@/lib/config";

export const dynamic = "force-static";

const SITE = siteUrl();

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function GET() {
  const releases = readReleases();
  const items = releases
    .map((release) => {
      const description = [
        release.summary ?? "",
        ...release.changes.map(
          (change) =>
            `${TYPE_LABEL[change.type] ?? change.type} ${change.item}: ${change.title}（${ACTION_LABEL[change.action] ?? change.action}）`,
        ),
      ]
        .filter(Boolean)
        .join("\n");
      return `    <item>
      <title>${escapeXml(`uiora 更新 · ${release.date}`)}</title>
      <link>${SITE}/changelog/${escapeXml(release.id)}</link>
      <guid>${SITE}/changelog/${escapeXml(release.id)}</guid>
      <pubDate>${new Date(release.date).toUTCString()}</pubDate>
      <description>${escapeXml(description)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>uiora changelog</title>
    <link>${SITE}/changelog</link>
    <description>uiora 的更新记录。</description>
    <language>zh-CN</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "content-type": "application/rss+xml; charset=utf-8" },
  });
}
