import type { ItemDocs } from "../types";

export default {
  a11y: [
    "每个数字是文本，滚动动画只改变显示值，最终值与读屏内容一致；reduced motion 下直接显示终值。",
    "小图表是装饰，放在 aria-hidden 的 SVG 中；数字本身承载信息，不依赖图形。",
    "分栏只是布局，语义上仍是列表；标题用 heading 组织。",
  ],
} satisfies ItemDocs;
