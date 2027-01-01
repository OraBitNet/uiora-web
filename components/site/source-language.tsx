import type { ReactNode } from "react";
import { SOURCE_LOCALE, type Locale } from "@/lib/i18n/config";

/** 未适配正文保留源文时，为阅读器与浏览器明确标出实际语言。 */
export function SourceLanguage({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  if (locale === SOURCE_LOCALE) return <>{children}</>;
  return <div lang={SOURCE_LOCALE}>{children}</div>;
}
