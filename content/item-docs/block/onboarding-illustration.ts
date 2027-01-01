import type { ItemDocs } from "../types";

export default {
  a11y: [
    "卡片标题是 h2，插画是装饰性 SVG 并带 role=\"img\" 与描述性标签；跳过、上一步、下一步都是原生按钮。",
    "步骤切换后标题与说明更新，进度点用 aria-label 给出第几步；焦点留在当前操作按钮上。",
    "最后一步完成后触发 onDone，读屏器通过标题变化得知完成；没有自动焦点抢夺。",
    "reduced motion 下插画与文案直接替换，不播放交叉淡入与缩放。",
  ],
} satisfies ItemDocs;
