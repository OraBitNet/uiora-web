export const LOCALES = ["zh-CN", "en"] as const;

export type Locale = (typeof LOCALES)[number];
export type ContentLocale = "zh" | "en";

export const SOURCE_LOCALE: Locale = "zh-CN";
export const DEFAULT_LOCALE: Locale = "en";

export interface LocaleConfig {
  label: string;
  htmlLang: string;
  openGraphLocale: string;
  direction: "ltr" | "rtl";
}

export const LOCALE_CONFIG: Record<Locale, LocaleConfig> = {
  "zh-CN": {
    label: "简体中文",
    htmlLang: "zh-CN",
    openGraphLocale: "zh_CN",
    direction: "ltr",
  },
  en: {
    label: "English",
    htmlLang: "en",
    openGraphLocale: "en_US",
    direction: "ltr",
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return value === "zh-CN" || value === "en";
}

export function contentLocale(locale: Locale): ContentLocale {
  return locale === "zh-CN" ? "zh" : "en";
}

export function normalizeLocalizedPath(path: string): string {
  if (path === "/") return "/";
  const prefixed = path.startsWith("/") ? path : `/${path}`;
  return prefixed.endsWith("/") ? prefixed.slice(0, -1) : prefixed;
}

export function localePath(locale: Locale, path: string): string {
  const normalized = normalizeLocalizedPath(path);
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function stripLocale(pathname: string): string {
  for (const locale of LOCALES) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) {
      return normalizeLocalizedPath(pathname.slice(locale.length + 1));
    }
  }
  return normalizeLocalizedPath(pathname || "/");
}

export function localeFromPathname(pathname: string): Locale | undefined {
  const first = pathname.split("/").filter(Boolean)[0];
  return isLocale(first) ? first : undefined;
}

export function alternateLanguages(path: string, locales: readonly Locale[] = LOCALES) {
  const languages = Object.fromEntries(
    locales.map((locale) => [LOCALE_CONFIG[locale].htmlLang, localePath(locale, path)]),
  );
  if (locales.includes(DEFAULT_LOCALE)) {
    languages["x-default"] = localePath(DEFAULT_LOCALE, path);
  }
  return languages;
}
