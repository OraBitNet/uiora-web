import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "loading",
      description: "加载时渲染骨架并标记区域忙碌。",
    },
    {
      name: "children",
      description: "目标布局，将每块内容放在 MorphBlock 内。",
    },
    {
      name: "stagger",
      description: "相邻区块按阅读顺序开始显现的间隔，单位为秒。",
    },
    {
      name: "loadingLabel",
      description: "加载时向辅助技术播报的文字。",
    },
    {
      name: "as",
      description: "根元素，默认使用 div。",
    },
    {
      name: "className",
      description: "根元素附加样式类。",
    },
    {
      name: "style",
      description: "根元素内联样式。",
    },
    {
      name: "MorphBlock.width / MorphBlock.height",
      description: "骨架尺寸，宽度默认 100%，高度默认 12px 或文本行总高度。",
      type: "number | string",
    },
    {
      name: "MorphBlock.radius",
      description: "骨架圆角，默认 6px，circle 用于圆形头像。",
      type: "number | string",
    },
    {
      name: "MorphBlock.lines / MorphBlock.lineHeight",
      description: "文本行数与单行高度，默认行高 20px，末行会缩短。",
      type: "number",
    },
    {
      name: "MorphBlock.as",
      description: "区块语义元素，默认 div。",
      type: "string",
    },
    {
      name: "MorphBlock.children",
      description: "加载结束后挂载的实际内容。",
      type: "ReactNode",
    },
    {
      name: "MorphBlock.className / MorphBlock.style",
      description: "区块附加样式类与内联样式。",
      type: "string / CSSProperties",
    },
  ],
  a11y: [
    "加载区域用 aria-busy 标记，隐藏状态文字播报加载内容。",
    "骨架形状对读屏隐藏，真实交互内容在加载结束后挂载。",
  ],
} satisfies ItemDocs;
