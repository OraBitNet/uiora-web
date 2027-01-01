import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsShell } from "@/components/site/docs-shell";
import { ChangeList } from "@/components/site/changelog";
import { FallbackNotice } from "@/components/site/fallback-notice";
import { SourceLanguage } from "@/components/site/source-language";
import { getItemReleases } from "@/content/changelog";
import { componentPageItems, getComponentPageItem } from "@/content/generated/registry";
import { localePath } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { localeFromPageParams } from "@/lib/i18n/page";
import { translatorFor } from "@/lib/i18n/server";

export function generateStaticParams() {
  return componentPageItems.map((item) => ({ slug: item.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await localeFromPageParams(params);
  const item = getComponentPageItem(slug);
  if (!item) return {};
  const t = translatorFor(locale);
  return pageMetadata(locale, `/components/${item.name}/changelog`, {
    title: t("changelog.componentTitle", { name: item.title }),
    description: t("changelog.componentDescription", { name: item.title }),
  });
}

export default async function ComponentChangelogPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  const item = getComponentPageItem(slug);
  if (!item) notFound();

  const releases = getItemReleases(item.name);
  const total = releases.reduce((count, entry) => count + entry.changes.length, 0);

  return (
    <DocsShell>
      <p className="s-small">
        <Link href={localePath(locale, `/components/${item.name}`)}>
          ← {item.title}
        </Link>
      </p>
      <div className="s-page-head">
        <h1 className="s-h1">
          {t("changelog.componentTitle", { name: item.title })}
        </h1>
        <p className="s-lede">{t("changelog.componentLede")}</p>
        <p className="s-page-meta">
          <span className="s-small">
            {t("changelog.changes", { count: total })}
          </span>
        </p>
      </div>
      <FallbackNotice locale={locale} />

      {total === 0 ? (
        <section className="s-section">
          <p className="s-body">{t("changelog.componentEmpty")}</p>
        </section>
      ) : (
        <SourceLanguage locale={locale}>
          {releases.map((entry) => (
            <section className="s-section" key={entry.release.id} id={`d${entry.release.id}`}>
              <div className="s-changelog-head">
                <h2 className="s-h3">
                  <Link href={localePath(locale, `/changelog/${entry.release.id}`)}>
                    {entry.release.date}
                  </Link>
                </h2>
              </div>
              <ChangeList
                changes={entry.changes}
                showItem={false}
                locale={locale}
              />
            </section>
          ))}
        </SourceLanguage>
      )}
    </DocsShell>
  );
}
