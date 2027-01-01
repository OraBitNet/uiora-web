import { LOCALE_CONFIG, SOURCE_LOCALE, type Locale } from "@/lib/i18n/config";
import { translatorFor } from "@/lib/i18n/server";

export function FallbackNotice({
  locale,
  sourceLocale = SOURCE_LOCALE,
}: {
  locale: Locale;
  sourceLocale?: Locale;
}) {
  if (locale === sourceLocale) return null;
  const t = translatorFor(locale);
  return (
    <aside className="s-fallback-notice" lang={LOCALE_CONFIG[locale].htmlLang}>
      <strong>{t("fallback.title")}</strong>
      <p>{t("fallback.description")}</p>
    </aside>
  );
}
