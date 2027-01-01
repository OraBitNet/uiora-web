import { createTranslator } from "use-intl/core";
import { SOURCE_LOCALE, type Locale } from "./config";
import { messagesFor, type Messages } from "./messages";

export function translatorFor(locale: Locale) {
  return createTranslator<Messages>({
    locale,
    messages: messagesFor(locale),
  });
}

export function sourceLanguageName(locale: Locale): string {
  if (locale === "zh-CN") return "简体中文";
  if (locale === "en") return "English";
  return locale;
}

export function fallbackLanguage(locale: Locale): Locale {
  return locale === SOURCE_LOCALE ? locale : SOURCE_LOCALE;
}
