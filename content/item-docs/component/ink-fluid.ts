import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "覆盖在墨迹之上的内容。",
    },
    {
      name: "intensity",
      description: "墨色深浅，0 到 1。",
    },
    {
      name: "tint",
      description: "新墨使用 --accent 的比例，0 到 1。",
    },
    {
      name: "force",
      description: "指针搅动强度，0 到 1。",
    },
    {
      name: "ambient",
      description: "无人操作 1.2 秒后自动缓慢搅动。",
    },
    {
      name: "interactive",
      description: "是否允许指针搅动墨迹。",
    },
    {
      name: "quality",
      description: "粒子密度与画布精度。",
    },
    {
      name: "className",
      description: "根节点附加 class；需要自设尺寸、背景与圆角。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "Canvas 装饰且不接收指针事件；children 保持完整交互与可读性。",
    "墨色透明度受限，正文在浅色与深色主题下都保持对比度。",
    "reduced motion 下只渲染一张静止帧并停止动画。",
  ],
} satisfies ItemDocs;
