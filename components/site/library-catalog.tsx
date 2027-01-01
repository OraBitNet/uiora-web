import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/site/docs-shell";
import { Badge } from "@/components/uiora/badge/badge";
import { libraryItems } from "@/content/generated/registry";
import type { RegistryKind } from "@/content/generated/registry";
import { statusMeta } from "@/content/status";
import { localePath, type Locale } from "@/lib/i18n/config";
import { translatorFor } from "@/lib/i18n/server";

export function LibraryCatalog({
  kind,
  locale,
}: {
  kind: Extract<RegistryKind, "block" | "screen">;
  locale: Locale;
}) {
  const t = translatorFor(locale);
  const items = libraryItems.filter((item) => item.kind === kind);
  const basePath = kind === "block" ? "/blocks" : "/screens";
  const kindLabel = t(kind === "block" ? "sidebar.block" : "sidebar.screen");

  return (
    <DocsShell>
      <div className="s-page-head">
        <div className="s-page-head-main">
          <h1 className="s-h1">{t(`pages.${kind === "block" ? "blocks" : "screens"}Title`)}</h1>
          <p className="s-lede">
            {t(`pages.${kind === "block" ? "blocks" : "screens"}Description`)}
          </p>
          <p className="s-catalog-meta">
            <span className="s-catalog-meta-item">
              {t("catalog.count", { count: items.length, kind: kindLabel })}
            </span>
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="s-body">{t("catalog.empty", { kind: kindLabel })}</p>
      ) : (
        <div className="s-catalog-grid">
          {items.map((item) => (
            <Link
              key={item.name}
              href={localePath(locale, `${basePath}/${item.name}`)}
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
      )}
    </DocsShell>
  );
}
