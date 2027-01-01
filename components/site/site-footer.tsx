import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/config";
import { translatorFor } from "@/lib/i18n/server";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = translatorFor(locale);
  return (
    <footer className="s-footer">
      <div className="s-wrap s-footer-inner">
        <span>uiora · {t("footer.summary")}</span>
        <span className="s-row">
          <Link href={localePath(locale, "/docs")}>{t("footer.install")}</Link>
          <Link href={localePath(locale, "/docs/motion")}>{t("footer.motion")}</Link>
          <Link href={localePath(locale, "/docs/theming")}>{t("footer.theming")}</Link>
          <Link href={localePath(locale, "/docs/accessibility")}>
            {t("footer.accessibility")}
          </Link>
          <Link href={localePath(locale, "/docs/ai")}>{t("footer.ai")}</Link>
          <Link href={localePath(locale, "/changelog")}>{t("footer.changelog")}</Link>
          <Link href={localePath(locale, "/design")}>{t("footer.design")}</Link>
          <Link href={localePath(locale, "/components")}>
            {t("footer.components")}
          </Link>
        </span>
      </div>
    </footer>
  );
}
