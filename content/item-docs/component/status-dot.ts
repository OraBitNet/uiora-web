import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "status",
      description: "状态预置，或任意自定义字符串；自定义时用 tone / shape / label 指定外观。",
    },
    {
      name: "label",
      description: "标签文字。缺省用预置文案；自定义状态则把状态名首字母大写。",
    },
    {
      name: "showLabel",
      description: "是否在圆点旁显示标签；为 false 时标签仍以视觉隐藏方式保留给读屏器。",
    },
    {
      name: "tone",
      description: "语义色，决定圆点颜色；预置已各自映射一种。",
    },
    {
      name: "shape",
      description: "标记轮廓；所有形状共用一个元素，切换时原地形变。",
    },
    {
      name: "pulse",
      description: "在线时的缓慢光晕，表示状态是实时的；仅 online 预置默认开启。",
    },
    {
      name: "size",
      description: "圆点与描边尺寸：8 / 10 / 12px。",
    },
    {
      name: "color",
      description: "用任意 CSS 颜色代替 tone 色。",
    },
    {
      name: "announce",
      description: "状态变化时用 aria-live 礼貌播报，适合单个重要状态，不要用在列表每一行。",
    },
    {
      name: "...props",
      description: "其余属性透传给外层 span，包括 className 与 style。",
    },
  ],
  a11y: [
    "状态不能只靠颜色：每种状态都有独立形状与文字标签。",
    "label 始终在可访问树中：showLabel 为 false 时以视觉隐藏方式保留。",
    "标签切换时，退役文案设 aria-hidden，只播报新文案。",
    "announce 为 true 时使用 role=\"status\" 与 aria-live=\"polite\"，仅用于需要被听到变化的重要状态，不要用在列表每一行。",
  ],
} satisfies ItemDocs;
