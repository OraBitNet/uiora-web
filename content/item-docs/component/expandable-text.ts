import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "要展示的文本；纯文本、段落或内联链接都可以。",
    },
    {
      name: "lines",
      description: "收起时显示的行数。",
    },
    {
      name: "expanded",
      description: "受控展开状态。",
    },
    {
      name: "defaultExpanded",
      description: "非受控时的初始展开状态。",
    },
    {
      name: "onExpandedChange",
      description: "展开状态变化时回调。",
    },
    {
      name: "moreLabel",
      description: "收起时的展开按钮文案。",
    },
    {
      name: "lessLabel",
      description: "展开后的收起按钮文案。",
    },
    {
      name: "...props",
      description: "其余属性透传给根节点。",
    },
  ],
  a11y: [
    "整段文字始终对读屏器可见，截断只是视觉裁剪，不会把内容移出可访问树。",
    "切换按钮带 aria-expanded 与 aria-controls，文案在「展开」「收起」之间切换。",
    "键盘焦点进入被裁剪区域里的链接或按钮时自动展开，避免焦点落在不可见内容上。",
    "reduced motion 下高度直接到位，不做平滑过渡。",
  ],
  en: {
    props: {
      children: "The text to display; can be plain text, paragraphs, or inline links.",
      lines: "Number of lines shown when collapsed.",
      expanded: "Controlled expanded state.",
      defaultExpanded: "Initial expanded state when uncontrolled.",
      onExpandedChange: "Callback when the expanded state changes.",
      moreLabel: "Label of the expand button when collapsed.",
      lessLabel: "Label of the collapse button when expanded.",
      "...props": "Remaining attributes are passed through to the root node.",
    },
    a11y: [
      "The full text is always visible to screen readers; truncation is only visual clipping and does not remove content from the accessibility tree.",
      "The toggle button has aria-expanded and aria-controls, and its label switches between “expand” and “collapse”.",
      "When keyboard focus enters a link or button inside the clipped region, it expands automatically so focus never lands on invisible content.",
      "Under reduced motion, height switches immediately without a smooth transition.",
    ],
  },
} satisfies ItemDocs;
