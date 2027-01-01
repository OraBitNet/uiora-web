import {
  LOCALES,
  SOURCE_LOCALE,
  type Locale,
} from "../../lib/i18n/config.ts";

/**
 * 页面级翻译发布状态。内容回退或源文变化不会修改这里；只有编辑人员明确发布
 * 或撤下一组语言内容时才调整。未列出的非源语言页面保持 noindex。
 */
const PUBLISHED_TRANSLATIONS = new Set([
  "/",
  "/components",
  "/blocks",
  "/screens",
]);

export function localizedPublicationState(path: string) {
  const published = PUBLISHED_TRANSLATIONS.has(path)
    ? [...LOCALES]
    : [SOURCE_LOCALE];
  return {
    published,
    indexable: (locale: Locale) => published.includes(locale),
  };
}
