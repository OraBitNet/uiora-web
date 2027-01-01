import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "variant",
      description: "视觉权重。primary 使用前景色填充，secondary 与 danger 使用表面与描边，ghost 完全透明。",
    },
    {
      name: "size",
      description: "控件高度：32 / 38 / 42。触屏主操作优先用 lg。",
    },
    {
      name: "loading",
      description: "显示转圈并用 aria-busy / aria-disabled 标记，保留键盘焦点并阻止重复提交。",
    },
    {
      name: "asChild",
      description: "把样式与按压缩放交给唯一的子元素，用于链接或 Radix 触发器；此模式不渲染 loading 指示。",
    },
    {
      name: "...props",
      description: "其余属性透传给底层元素，包括 disabled 与 onClick。",
    },
  ],
  a11y: [
    "图标按钮必须提供 aria-label，纯装饰图标加 aria-hidden。",
    "loading 期间保留键盘焦点，用 aria-disabled 标记不可用并阻止重复提交。",
    "primary 表示页面主操作，一个界面只保留一个；破坏性操作用 danger。",
    "asChild 渲染为链接时，链接本身必须有可读文字或 aria-label。",
  ],
  en: {
    props: {
      variant: "Visual weight. primary fills with the foreground color, secondary and danger use surface and border, ghost is fully transparent.",
      size: "Control height: 32 / 38 / 42. Prefer lg for primary touch actions.",
      loading: "Shows a spinner and marks the button with aria-busy / aria-disabled; keeps keyboard focus and prevents duplicate submits.",
      asChild: "Merges styles and press scale into the single child, for links or Radix triggers; this mode renders no loading indicator.",
      "...props": "Remaining attributes pass through to the underlying element, including disabled and onClick.",
    },
    a11y: [
      "Icon-only buttons must provide an aria-label; decorative icons get aria-hidden.",
      "During loading, keep keyboard focus, mark unavailable with aria-disabled, and block duplicate submits.",
      "primary marks the page's main action — keep only one per screen; use danger for destructive actions.",
      "When asChild renders a link, the link itself must have readable text or an aria-label.",
    ],
  },
} satisfies ItemDocs;
