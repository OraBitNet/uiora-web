import { readFileSync } from "node:fs";
import path from "node:path";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ui.orabit.net";

interface Release {
  version: string;
  date: string;
  summary?: string;
  changes: Array<{ item: string; title: string; body?: string }>;
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function readReleases(): Release[] {
  try {
    const raw = readFileSync(
      path.join(process.cwd(), "content", "generated", "changelog.json"),
      "utf8",
    );
    return (JSON.parse(raw) as { releases?: Release[] }).releases ?? [];
  } catch {
    return [];
  }
}

export function GET() {
  const releases = readReleases();
  const items = releases
    .map((release) => {
      const description = [
        release.summary ?? "",
        ...release.changes.map((change) => `${change.item}: ${change.title}`),
      ]
        .filter(Boolean)
        .join("\n");
      return `    <item>
      <title>${escapeXml(`uiora ${release.version}`)}</title>
      <link>${SITE}/changelog#v${escapeXml(release.version)}</link>
      <guid>${SITE}/changelog#v${escapeXml(release.version)}</guid>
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
