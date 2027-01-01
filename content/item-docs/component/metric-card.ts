import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "指标名，位于数值上方；变化时逐词上浮。",
    },
    {
      name: "value",
      description: "当前读数；变化时数字逐位滚动，增位与减位都会补间。",
    },
    {
      name: "suffix",
      description: "紧跟在数值后的单位，例如 %。",
    },
    {
      name: "change",
      description: "变化量文案，例如 +18.4%；以 + 开头显示为正向，以 - 开头显示为负向；省略时不显示。",
    },
    {
      name: "context",
      description: "变化量的对照说明，位于卡片底部；变化时逐词上浮。",
    },
  ],
  a11y: [
    "整张卡片是一个 article，标签、数值与对照说明都以文本给出；滚动的数字层对读屏隐藏，只念一次完整数值与后缀。",
    "变化量同时用正负号、箭头与颜色表达，不只依赖颜色；没有 change 时不渲染该位置。",
    "数值更新时数字按位滚动，标签与说明逐词上浮，宽度过渡保持行内不跳动；reduced motion 下直接替换文字。",
    "窄容器中标签与说明可以换行，数值保持完整，不会被截断。",
  ],
  en: {
    props: {
      label: "Metric name above the value; on change it floats up word by word.",
      value: "Current reading; on change the digits roll place by place, tweening both added and removed digits.",
      suffix: "Unit immediately after the value, such as %.",
      change: "Change text, such as +18.4%; a leading + reads as positive and a leading - as negative; not shown when omitted.",
      context: "Comparison note for the change at the bottom of the card; on change it floats up word by word.",
    },
    a11y: [
      "The whole card is an article, with the label, value and comparison note all given as text; the rolling digit layer is hidden from screen readers, which read the full value and suffix once.",
      "The change is expressed with sign, arrow and color at once, never color alone; when there is no change, that slot is not rendered.",
      "When the value updates, digits roll place by place while the label and note float up word by word, and the width transition keeps the line from jumping; under reduced motion the text is replaced instantly.",
      "In narrow containers the label and note can wrap while the value stays complete and is never truncated.",
    ],
  },
} satisfies ItemDocs;
