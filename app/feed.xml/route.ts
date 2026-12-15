import { ACTION_LABEL, TYPE_LABEL, readReleases } from "@/content/changelog";
import { siteUrl } from "@/lib/config";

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
      <title>${escapeXml(`uiora ${release.version}`)}</title>
      <link>${SITE}/changelog/${escapeXml(release.version)}</link>
      <guid>${SITE}/changelog/${escapeXml(release.version)}</guid>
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
    <description>uiora 每个版本的变更记录。</description>
    <language>zh-CN</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "content-type": "application/rss+xml; charset=utf-8" },
  });
}
