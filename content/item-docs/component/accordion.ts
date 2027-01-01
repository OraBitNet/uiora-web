import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "分区列表，每项含标题与内容。",
    },
    {
      name: "defaultOpen",
      description: "初始展开的分区索引；传 -1 表示全部收起。",
    },
    {
      name: "size",
      description: "字号尺度。lg 适合页面级常见问题：问题用大字号、答案用正文。",
    },
  ],
  a11y: [
    "每个标题由手风琴原语渲染成带 aria-expanded 与 aria-controls 的按钮，同一时间只展开一个面板。",
    "闭合面板在收起动画结束后移出可访问树；方向键在标题间移动，Home/End 跳到首尾，Enter/Space 展开或收起。",
    "reduced motion 下高度与透明度一步到位，只保留必要的状态切换。",
  ],
  en: {
    props: {
      items: "Section list; each entry has a title and content.",
      defaultOpen: "Index of the initially expanded section; pass -1 to collapse all.",
      size: "Font size scale. lg suits page-level FAQs: questions in large type, answers in body text.",
    },
    a11y: [
      "Each heading is rendered by the accordion primitive as a button with aria-expanded and aria-controls; only one panel is expanded at a time.",
      "Collapsed panels are removed from the accessibility tree after the collapse animation ends; arrow keys move between headings, Home/End jump to the first and last, Enter/Space expand or collapse.",
      "Under reduced motion, height and opacity change in one step, keeping only the necessary state change.",
    ],
  },
} satisfies ItemDocs;
