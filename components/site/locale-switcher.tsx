"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "use-intl";
import { LOCALES, LOCALE_CONFIG, isLocale, localePath, stripLocale } from "@/lib/i18n/config";

export function LocaleSwitcher() {
  const activeLocale = useLocale();
  const t = useTranslations("common");
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  if (!isLocale(activeLocale)) return null;

  const pagePath = stripLocale(pathname);

  return (
    <nav className="s-locale-switcher" aria-label={t("language")}>
      {LOCALES.map((locale) => {
        const active = locale === activeLocale;
        const href = localePath(locale, pagePath);
        return (
          <Link
            key={locale}
            href={href}
            hrefLang={LOCALE_CONFIG[locale].htmlLang}
            lang={LOCALE_CONFIG[locale].htmlLang}
            aria-current={active ? "page" : undefined}
            data-active={active ? "" : undefined}
            onClick={(event) => {
              if (active) {
                event.preventDefault();
                return;
              }
              event.preventDefault();
              router.replace(`${href}${window.location.search}${window.location.hash}`);
            }}
          >
            {locale === "zh-CN" ? "中" : "EN"}
            <span className="s-sr-only">{LOCALE_CONFIG[locale].label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
