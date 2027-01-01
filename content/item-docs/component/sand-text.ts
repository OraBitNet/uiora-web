import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "text",
      description: "要形成的单行文字，切换时旧文字散落。",
    },
    {
      name: "grain",
      description: "沙粒在画布上的边长，单位为 CSS 像素。",
    },
    {
      name: "radius",
      description: "指针拨动半径，单位为 CSS 像素。",
    },
    {
      name: "palette",
      description: "颗粒颜色列表，默认取当前文字颜色。",
    },
    {
      name: "as",
      description: "承载真实文字的语义元素，默认 h2。",
    },
    {
      name: "className",
      description: "根元素附加样式类。",
    },
    {
      name: "style",
      description: "根元素内联样式。",
    },
  ],
  a11y: [
    "语义化标题保留可读文字，画布仅用作视觉表现。",
    "减少动态效果时文字立即成形，关闭拨动效果。",
  ],
} satisfies ItemDocs;
