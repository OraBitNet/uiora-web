import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "要显示的值。数字经过 format；字符串原样渲染。",
    },
    {
      name: "format",
      description: "数字格式化函数；缺省按 en-US 分组，12480 显示为 12,480。",
    },
    {
      name: "duration",
      description: "第一列滚轮滚动秒数，后续列依次叠加 stagger。",
    },
    {
      name: "stagger",
      description: "相邻列停下的间隔秒数，从左到右。",
    },
    {
      name: "spins",
      description: "数字落定前额外转的整圈数；0 直接滚到新值。",
    },
    {
      name: "align",
      description: "长度变化时按哪端对齐；数字默认 end，999 到 1,000 在左侧增长。",
    },
    {
      name: "announce",
      description: "新值出现时用 aria-live 礼貌播报。",
    },
    {
      name: "className",
      description: "附加到根 span 的类名。",
    },
    {
      name: "style",
      description: "根 span 的行内样式。",
    },
  ],
  a11y: [
    "视觉滚动层 aria-hidden，真实文本放在带 aria-live 的隐藏节点中，读屏器读到的是最终值。",
    "announce 为 true 时新值礼貌播报；频繁变化的指标不要开启，避免播报噪音。",
    "颜色不是唯一信息载体，数值本身即文本。",
  ],
} satisfies ItemDocs;
