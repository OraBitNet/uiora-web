import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "photos",
      description: "照片数组：{ src, alt, width, height }；宽高用原始比例。",
    },
    {
      name: "cellSize",
      description: "网格单元尺寸（px）；默认约为画框宽度的四分之一，限制在 130 到 240。",
    },
    {
      name: "onFocusChange",
      description: "照片打开或关闭时回调。",
    },
    {
      name: "label",
      description: "画板可访问名称。",
    },
    {
      name: "aspectRatio",
      description: "画框的 CSS 宽高比。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "画板是带名称与 aria-roledescription=pannable board 的区域；每个可见照片是带 alt 名称的按钮。",
    "Tab 在可见照片之间移动，方向键按格平移画板，Enter 或 Space 打开照片，Escape 关闭并回到原 tile。",
    "打开的照片是带 alt 名称的 dialog，关闭按钮自动获得焦点；reduced motion 下去掉惯性与深度拖尾，照片交叉淡入。",
  ],
} satisfies ItemDocs;
