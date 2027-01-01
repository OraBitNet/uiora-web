"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "use-intl";
import { Button } from "@/components/uiora/button/button";
import { isLocale, localePath } from "@/lib/i18n/config";

export default function NotFound() {
  const activeLocale = useLocale();
  const locale = isLocale(activeLocale) ? activeLocale : "en";
  const t = useTranslations("notFound");
  return (
    <div className="s-wrap" id="content">
      <div className="s-page-head">
        <p className="s-small">{t("eyebrow")}</p>
        <h1 className="s-h1">{t("heading")}</h1>
        <p className="s-lede">{t("body")}</p>
        <div className="s-home-actions">
          <Button asChild>
            <Link href={localePath(locale, "/components")}>{t("components")}</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href={localePath(locale, "/docs")}>{t("docs")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
