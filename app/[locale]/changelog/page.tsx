import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell } from "@/components/site/docs-shell";
import { ChangeList } from "@/components/site/changelog";
import { FallbackNotice } from "@/components/site/fallback-notice";
import { SourceLanguage } from "@/components/site/source-language";
import { readReleases } from "@/content/changelog";
import { localePath } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { localeFromPageParams } from "@/lib/i18n/page";
import { translatorFor } from "@/lib/i18n/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  return pageMetadata(locale, "/changelog", {
    title: t("pages.changelogTitle"),
    description: t("pages.changelogDescription"),
  });
}

export default async function ChangelogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  const releases = readReleases();

  return (
    <DocsShell>
      <div className="s-page-head s-page-head-split">
        <div className="s-page-head-main">
          <h1 className="s-h1">{t("pages.changelogTitle")}</h1>
          <p className="s-lede">{t("changelog.lede")}</p>
        </div>
        <div className="s-page-actions">
          <Link className="s-page-action" href="/changelog/markdown">
            {t("changelog.markdown")}
          </Link>
          <Link className="s-page-action" href={localePath(locale, "/feed.xml")}>
            {t("changelog.feed")}
          </Link>
        </div>
      </div>
      <FallbackNotice locale={locale} />

      {releases.length === 0 ? (
        <section className="s-section">
          <p className="s-body">{t("changelog.empty")}</p>
        </section>
      ) : (
        <SourceLanguage locale={locale}>
          {releases.map((release) => (
            <section className="s-section" key={release.id} id={`d${release.id}`}>
              <div className="s-changelog-head">
                <h2 className="s-h3">
                  <Link href={localePath(locale, `/changelog/${release.id}`)}>
                    {release.date}
                  </Link>
                </h2>
                <span className="s-small">
                  {t("changelog.changes", { count: release.changes.length })}
                </span>
              </div>
              {release.summary ? <p className="s-body">{release.summary}</p> : null}
              <ChangeList changes={release.changes} locale={locale} />
            </section>
          ))}
        </SourceLanguage>
      )}
    </DocsShell>
  );
}
