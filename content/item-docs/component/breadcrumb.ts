import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "从根到当前页的路径；有 href 渲染链接，只有 onClick 渲染按钮。",
    },
    {
      name: "ariaLabel",
      description: "导航地标的可访问名称。",
    },
  ],
  a11y: [
    "整体是带 aria-label 的 nav 地标加有序列表，路径的顺序对读屏器可见。",
    "最后一项是 span 并带 aria-current=\"page\"，永远不会渲染成链接；分隔箭头 aria-hidden。",
    "只有 onClick 的层级渲染为原生 button，回车与空格都能触发，与链接保持同一 Tab 序列。",
    "路径变长时允许换行，单个层级内部不换行；组件不截断长路径，需要折叠请在业务侧处理。",
  ],
  en: {
    props: {
      items: "Path from the root to the current page; items with href render a link, items with only onClick render a button.",
      ariaLabel: "Accessible name of the navigation landmark.",
    },
    a11y: [
      "The whole thing is a nav landmark with an aria-label plus an ordered list, so the order of the path is visible to screen readers.",
      "The last item is a span with aria-current=\"page\" and is never rendered as a link; the separator arrows are aria-hidden.",
      "Levels that only have onClick render as native buttons, triggered by both Enter and Space, and stay in the same tab order as links.",
      "Long paths are allowed to wrap, while a single level does not wrap; the component does not truncate long paths, so collapse them in the consuming app if needed.",
    ],
  },
} satisfies ItemDocs;
