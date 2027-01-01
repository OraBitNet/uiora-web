import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "要展示的数值。",
    },
    {
      name: "label",
      description: "数字上方的小标题。",
    },
    {
      name: "prefix",
      description: "数字前的文本，例如货币符号。",
    },
    {
      name: "suffix",
      description: "数字后的文本，例如单位。",
    },
    {
      name: "decimals",
      description: "固定的小数位数，限制在 0 到 8 之间。",
    },
    {
      name: "animateOnView",
      description: "首次进入约 60% 可视区时是否从零滚动到目标值。",
    },
    {
      name: "locale",
      description: "分组与小数点的 locale。",
    },
  ],
  a11y: [
    "可见数字层 aria-hidden，读屏只读 VisuallyHidden 中一次完整文本：前缀、格式化数值与后缀。",
    "组件没有 aria-live，周期更新不会主动播报；需要播报时应在外部包一层 live 区域。",
    "label 是普通文本，用于补充说明，不构成可访问名称。",
    "reduced motion 下 RollingNumber 直接呈现目标值；animateOnView 只在首次进入约 60% 可视区时从零滚动。",
  ],
  en: {
    props: {
      value: "The number to display.",
      label: "Small heading above the number.",
      prefix: "Text before the number, such as a currency symbol.",
      suffix: "Text after the number, such as a unit.",
      decimals: "Fixed number of decimal places, clamped between 0 and 8.",
      animateOnView: "Whether to roll from zero to the target value the first time about 60% of it enters the viewport.",
      locale: "Locale for grouping and decimal separators.",
    },
    a11y: [
      "The visible number layer is aria-hidden; screen readers read the full text in VisuallyHidden once: prefix, formatted value, and suffix.",
      "The component has no aria-live, so periodic updates are not announced; wrap it in an external live region when announcements are needed.",
      "label is plain text for supplementary context and does not form the accessible name.",
      "Under reduced motion RollingNumber shows the target value directly; animateOnView rolls from zero only the first time about 60% enters the viewport.",
    ],
  },
} satisfies ItemDocs;
