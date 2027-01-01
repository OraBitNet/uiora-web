import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "sources",
      description: "左侧数据源。",
    },
    {
      name: "destinations",
      description: "右侧目的地。",
    },
    {
      name: "core",
      description: "中央处理核心的文案与初始计数。",
    },
    {
      name: "speed",
      description: "数据包速度倍率。",
    },
    {
      name: "paused",
      description: "暂停流动。",
    },
    {
      name: "accent",
      description: "路径与数据包的强调色。",
    },
    {
      name: "label",
      description: "整张图的可访问描述；未传时由节点文案生成。",
    },
    {
      name: "caption",
      description: "图下方的说明。",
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
    "整张图是一个 role=img 的元素，aria-label 由节点标签生成（可用 label 覆盖），完整描述数据流向。",
    "节点不是控件，不进入 Tab 顺序；悬停详情只是补充信息。",
    "reduced motion 下隐藏流动数据包，保留静态图示与计数。",
  ],
} satisfies ItemDocs;
