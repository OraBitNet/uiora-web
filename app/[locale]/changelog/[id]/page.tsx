import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsShell } from "@/components/site/docs-shell";
import { ChangeList } from "@/components/site/changelog";
import { FallbackNotice } from "@/components/site/fallback-notice";
import { SourceLanguage } from "@/components/site/source-language";
import { readReleases } from "@/content/changelog";
import { localePath } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { localeFromPageParams } from "@/lib/i18n/page";
import { translatorFor } from "@/lib/i18n/server";

export function generateStaticParams() {
  return readReleases().map((release) => ({ id: release.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  return pageMetadata(locale, `/changelog/${id}`, {
    title: t("changelog.releaseTitle", { id }),
    description: t("changelog.releaseDescription", { id }),
  });
}

export default async function ChangelogUpdatePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { id } = await params;
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  const releases = readReleases();
  const release = releases.find((entry) => entry.id === id);
  if (!release) notFound();

  const index = releases.findIndex((entry) => entry.id === id);
  const newer = index > 0 ? releases[index - 1] : null;
  const older = index < releases.length - 1 ? releases[index + 1] : null;

  return (
    <DocsShell>
      <p className="s-small">
        <Link href={localePath(locale, "/changelog")}>
          ← {t("changelog.all")}
        </Link>
      </p>
      <FallbackNotice locale={locale} />

      <SourceLanguage locale={locale}>
        <div className="s-page-head">
          <h1 className="s-h1">uiora {release.date}</h1>
          <p className="s-lede">
            {release.summary ?? t("changelog.releaseLede")}
          </p>
          <p className="s-page-meta">
            <span className="s-small">
              {t("changelog.changes", { count: release.changes.length })}
            </span>
          </p>
        </div>

        <section className="s-section">
          <ChangeList changes={release.changes} locale={locale} />
        </section>

        <nav aria-label={t("changelog.releaseNav")} className="s-changelog-head">
          {older ? (
            <Link href={localePath(locale, `/changelog/${older.id}`)}>
              ← {older.date}
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={localePath(locale, `/changelog/${newer.id}`)}>
              {newer.date} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </SourceLanguage>
    </DocsShell>
  );
}
