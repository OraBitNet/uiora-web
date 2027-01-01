import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/site/docs-shell";
import { Badge } from "@/components/uiora/badge/badge";
import { componentItems } from "@/content/generated/registry";
import { statusMeta } from "@/content/status";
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
  return pageMetadata(locale, "/components", {
    title: t("pages.componentsTitle"),
    description: t("pages.componentsDescription"),
  });
}

export default async function ComponentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeFromPageParams(params);
  const t = translatorFor(locale);
  return (
    <DocsShell>
      <div className="s-page-head">
        <div className="s-page-head-main">
          <h1 className="s-h1">{t("pages.componentsTitle")}</h1>
          <p className="s-lede">{t("catalog.componentsLede")}</p>
          <p className="s-catalog-meta">
            <span className="s-catalog-meta-item">
              {t("catalog.count", {
                count: componentItems.length,
                kind: t("sidebar.component"),
              })}
            </span>
          </p>
        </div>
      </div>

      <div className="s-catalog-grid">
        {componentItems.map((item) => (
          <Link
            key={item.name}
            href={localePath(locale, `/components/${item.name}`)}
            className="s-catalog-card"
          >
            <span className="s-catalog-card-head">
              <span className="s-catalog-card-title">
                <span className="s-catalog-card-name">{item.title}</span>
                <Badge
                  size="sm"
                  pill
                  tone={statusMeta(item.status).tone}
                  title={t(
                    item.status === "stable"
                      ? "status.stableDescription"
                      : item.status === "beta"
                        ? "status.betaDescription"
                        : "status.experimentalDescription",
                  )}
                >
                  {statusMeta(item.status).label}
                </Badge>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="s-catalog-card-arrow"
                size={14}
                strokeWidth={1.8}
              />
            </span>
            <span className="s-catalog-card-desc">
              {locale === "zh-CN"
                ? (item.descriptionZh ?? item.description)
                : item.description}
            </span>
          </Link>
        ))}
      </div>
    </DocsShell>
  );
}
