import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "tone",
      description: "状态角色。每种色调都是语义 token 的柔和着色，文字使用同色。",
    },
    {
      name: "size",
      description: "高度 20 / 24 / 28px，文字 11 / 12 / 14px。",
    },
    {
      name: "icon",
      description: "前置图标，按尺寸缩放到 12 / 14 / 16px 并绘制为色调颜色；图标组件变化时交叉淡入。",
    },
    {
      name: "dot",
      description: "前置状态圆点，使用色调颜色。设置 icon 时忽略。",
    },
    {
      name: "color",
      description: "来自共享 --tone-* 调色板的分类颜色，用于方法标签等，会覆盖 tone。",
    },
    {
      name: "outline",
      description: "在色调颜色上绘制发丝边框，默认关闭。",
    },
    {
      name: "pill",
      description: "完全圆角两端，替代默认的 5 / 6 / 7px 圆角。",
    },
    {
      name: "...props",
      description: "其余属性透传给根节点。",
    },
  ],
  a11y: [
    "徽标是带文本的普通行内元素，状态由文案本身表达；圆点与图标标记 aria-hidden，读屏不会念出重复信息。",
    "宽度、图标与文字变化都是视觉过渡，不改变语义；reduced motion 下宽度直接切换、图标与文字即时替换。",
    "文本不会被截断，窄容器中随内容换行；颜色只在描边与底色上叠加，正文保持足够对比度。",
  ],
  en: {
    props: {
      tone: "Status role. Each tone is a soft tint of semantic tokens with matching text color.",
      size: "Height 20 / 24 / 28px, text 11 / 12 / 14px.",
      icon: "Leading icon, scaled to 12 / 14 / 16px by size and painted in the tone color; cross-fades when the icon component changes.",
      dot: "Leading status dot in the tone color. Ignored when icon is set.",
      color: "Category color from the shared --tone-* palette, used for method labels and similar; overrides tone.",
      outline: "Draws a hairline border in the tone color; off by default.",
      pill: "Fully rounds both ends instead of the default 5 / 6 / 7px radius.",
      "...props": "Remaining attributes are passed through to the root node.",
    },
    a11y: [
      "The badge is a plain inline element with text, and the status is carried by the copy itself; the dot and icon are aria-hidden so screen readers do not repeat information.",
      "Width, icon and text changes are visual transitions that do not change semantics; under reduced motion the width switches instantly and icon and text are replaced immediately.",
      "Text is never truncated and wraps with the content in narrow containers; color is applied only to the border and background, keeping sufficient contrast for the text.",
    ],
  },
} satisfies ItemDocs;
