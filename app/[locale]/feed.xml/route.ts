import { ACTION_LABEL, TYPE_LABEL, readReleases } from "@/content/changelog";
import { siteUrl } from "@/lib/config";
import { LOCALES, isLocale, localePath } from "@/lib/i18n/config";
import { translatorFor } from "@/lib/i18n/server";

export const dynamic = "force-static";

const SITE = siteUrl();

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale: value } = await params;
  if (!isLocale(value)) {
    return new Response("Not found", { status: 404 });
  }
  const locale = value;
  const t = translatorFor(locale);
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
      <title>${escapeXml(`uiora · ${release.date}`)}</title>
      <link>${SITE}${localePath(locale, `/changelog/${release.id}`)}</link>
      <guid>${SITE}${localePath(locale, `/changelog/${release.id}`)}</guid>
      <pubDate>${new Date(release.date).toUTCString()}</pubDate>
      <description>${escapeXml(description)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>uiora changelog</title>
    <link>${SITE}${localePath(locale, "/changelog")}</link>
    <description>${escapeXml(t("pages.changelogDescription"))}</description>
    <language>zh-CN</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "content-type": "application/rss+xml; charset=utf-8" },
  });
}
