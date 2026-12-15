/**
 * 文案多语言解析
 * ---------------------------------------------------------------------------
 * 中文是主源（props.data.ts / a11y.ts），英文是可选的覆盖层（props.en.ts / a11y.en.ts）。
 * 解析时逐项回退：某条英文缺失就用中文，保证英文覆盖层为空时输出与迁移前一致。
 */
import { a11y } from "@/content/a11y";
import { a11yEn } from "@/content/a11y.en";
import { props, type PropRow } from "@/content/props";
import { propsEn } from "@/content/props.en";

export type Locale = "zh" | "en";

/** 解析某个组件的 Props 行，en 时用英文描述覆盖，缺失逐条回退中文。 */
export function resolvePropRows(name: string, locale: Locale): PropRow[] {
  const rows = props[name] ?? [];
  if (locale === "zh") return rows;
  const en = propsEn[name] ?? {};
  return rows.map((row) => ({ ...row, description: en[row.name] ?? row.description }));
}

/** 解析某个组件的可访问性条目；en 覆盖层条目数与中文源一致时整组采用，否则回退中文。 */
export function resolveA11y(name: string, locale: Locale): string[] {
  const zh = a11y[name] ?? [];
  if (locale === "zh") return zh;
  const en = a11yEn[name];
  return en && en.length === zh.length ? en : zh;
}
