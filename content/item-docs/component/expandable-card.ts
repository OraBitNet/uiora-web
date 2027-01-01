import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "卡片标题，也是展开按钮与卡片的可访问名称。",
    },
    {
      name: "description",
      description: "标题下方的一句话摘要，展开时随字数变化滚动切换。",
    },
    {
      name: "children",
      description: "展开后显示的详细内容。",
    },
    {
      name: "defaultExpanded",
      description: "初始是否展开。",
    },
    {
      name: "width",
      description: "收起时的最大宽度（px），居中且不超过容器；省略时填满容器。",
    },
    {
      name: "expandedWidth",
      description: "展开时的最大宽度（px），让卡片向外扩展更多空间；默认等于 width。",
    },
    {
      name: "className",
      description: "根节点（article）类名。",
      type: "string",
    },
    {
      name: "style",
      description: "根节点的内联样式。",
      type: "CSSProperties",
    },
    {
      name: "...props",
      description: "其余 article 属性透传。",
    },
  ],
  a11y: [
    "标题区是 button，带 aria-expanded 与 aria-controls；Enter/Space 切换展开。",
    "收起时面板标记 inert，内部不可聚焦也不会被读屏器读到，展开后恢复。",
    "摘要变化以可见文本呈现，不靠动画传达状态；reduced motion 下直接到位。",
  ],
  en: {
    props: {
      title: "Card title, which is also the accessible name of the expand button and the card.",
      description: "A one-sentence summary below the title that scrolls and swaps as the text length changes when expanded.",
      children: "Detailed content shown after expansion.",
      defaultExpanded: "Whether it is initially expanded.",
      width: "Maximum width (px) when collapsed, centered and not exceeding the container; when omitted, it fills the container.",
      expandedWidth: "Maximum width (px) when expanded, letting the card extend outward for more space; defaults to width.",
      className: "Class name for the root node (article).",
      style: "Inline style for the root node.",
      "...props": "Remaining article attributes are passed through.",
    },
    a11y: [
      "The title area is a button with aria-expanded and aria-controls; Enter/Space toggles expansion.",
      "When collapsed, the panel is marked inert so its contents cannot be focused or read by screen readers; this is restored on expansion.",
      "Summary changes are presented as visible text rather than conveyed through animation; under reduced motion they switch immediately.",
    ],
  },
} satisfies ItemDocs;
