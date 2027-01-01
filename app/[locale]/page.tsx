import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/uiora/button/button";
import { HomePlayground } from "@/components/site/home-playground";
import { HomeLibrary } from "@/components/site/home-library";
import { componentItems, kindCounts } from "@/content/generated/registry";
import { installCommandFor, siteUrl } from "@/lib/config";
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
  return pageMetadata(locale, "/", {
    title: t("pages.homeTitle"),
    description: t("pages.homeDescription"),
  });
}

const SITE = siteUrl();

const byName = new Map(componentItems.map((item) => [item.name, item]));

type ComponentItem = (typeof componentItems)[number];

function requireItem(name: string): ComponentItem {
  const item = byName.get(name);
  if (!item) {
    throw new Error(`首页引用了不存在的组件：${name}`);
  }
  return item;
}

const featured = requireItem("line-chart");

const gallery = [
  ["slider", "controls"],
  ["rating", "controls"],
  ["number-field", "controls"],
  ["sparkline", "data"],
  ["donut-chart", "data"],
  ["bar-chart", "data"],
  ["image-compare", "composition"],
  ["reactions", "composition"],
  ["carousel", "composition"],
] as const;

const galleryItems = gallery.map(([name, group]) => {
  const item = requireItem(name);
  return { name, group, title: item.title };
});

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "uiora",
    description: t("pages.homeDescription"),
    url: `${SITE}${localePath(locale, "/")}`,
  };
  const faqs = [1, 2, 3, 4, 5].map((index) => ({
    question: t(`home.faqQ${index}` as "home.faqQ1"),
    answer: t(`home.faqA${index}` as "home.faqA1"),
  }));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />
      <main id="home-main" className="s-home" tabIndex={-1}>
        <section className="s-home-stage" aria-labelledby="home-title">
          <div className="s-home-hero">
            <h1 id="home-title" className="s-home-title">
              {t("home.title")}
            </h1>
            <p className="s-home-lede">
              {t("home.intro", {
                components: kindCounts.component,
                blocks: kindCounts.block,
                screens: kindCounts.screen,
                ai: kindCounts.ai,
              })}
              <br />
              {t("home.installLine")}
            </p>
            <div className="s-home-actions">
              <Button asChild>
                <Link href={localePath(locale, "/components")}>
                  {t("home.browse")}
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href={localePath(locale, "/docs")}>
                  {t("home.install")}
                </Link>
              </Button>
            </div>
          </div>
          <HomePlayground
            title={featured.title}
            href={localePath(locale, `/components/${featured.name}`)}
            command={installCommandFor(featured.name)}
          />
        </section>

        <div className="s-home-content">
          <section className="s-home-section">
            <div className="s-home-section-head">
              <h2 className="s-home-h2">{t("home.featured")}</h2>
              <Link
                href={localePath(locale, "/components")}
                className="s-home-link"
              >
                {t("home.allComponents", { count: kindCounts.component })}
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
            <HomeLibrary items={galleryItems} />
            {locale !== "zh-CN" ? (
              <p className="s-small">{t("gallery.fixtureNote")}</p>
            ) : null}
          </section>

          <section className="s-home-public" aria-labelledby="home-public-title">
            <div className="s-home-public-copy">
              <h2 id="home-public-title" className="s-home-h2">
                {t("home.sourceTitle")}
              </h2>
              <p className="s-home-body">
                {t("home.sourceBody")}
              </p>
              <Link
                href={localePath(locale, "/docs/ai")}
                className="s-home-link"
              >
                {t("home.aiLink")}
                <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
              </Link>
            </div>
            <dl className="s-home-public-stats">
              <div>
                <dt>{t("sidebar.component")}</dt>
                <dd>{kindCounts.component}</dd>
              </div>
              <div>
                <dt>{t("sidebar.block")}</dt>
                <dd>{kindCounts.block}</dd>
              </div>
              <div>
                <dt>{t("sidebar.screen")}</dt>
                <dd>{kindCounts.screen}</dd>
              </div>
              <div>
                <dt>{t("sidebar.kindAi")}</dt>
                <dd>{kindCounts.ai}</dd>
              </div>
            </dl>
          </section>

          <section className="s-home-faq-section" aria-labelledby="home-faq-title">
            <h2 id="home-faq-title" className="s-home-h2">
              {t("home.faqTitle")}
            </h2>
            <div className="s-home-faq">
              {faqs.map((item) => (
                <details key={item.question} className="s-home-faq-item">
                  <summary>
                    {item.question}
                    <ChevronDown
                      className="s-home-faq-chevron"
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.8}
                    />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="s-home-final" aria-labelledby="home-final-title">
            <div className="s-home-final-glow" aria-hidden="true" />
            <h2 id="home-final-title" className="s-home-final-title">
              {t("home.finalTitle")}
            </h2>
            <p className="s-home-body">
              {t("home.finalBody")}
            </p>
            <div className="s-home-actions">
              <Button asChild>
                <Link href={localePath(locale, "/components")}>
                  {t("home.browse")}
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href={localePath(locale, "/docs")}>
                  {t("home.install")}
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
