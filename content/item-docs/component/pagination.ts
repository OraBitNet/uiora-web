import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "page",
      description: "当前页，从 1 开始；越界时按范围钳制。",
    },
    {
      name: "pageCount",
      description: "总页数；为 0 时渲染空的 nav。",
    },
    {
      name: "onPageChange",
      description: "请求跳转到的页码。",
    },
    {
      name: "label",
      description: "导航地标的可访问名称。",
    },
  ],
  a11y: [
    "整体是带 label 的 nav 地标，页码按钮名称为「第 N 页」，当前页带 aria-current=\"page\"。",
    "首页与末页时上一页、下一页按钮禁用，而不是移除，位置始终稳定。",
    "任何页数都只渲染五个页码，Tab 序列长度可预期；容器变窄时整行换行而不是挤压按钮。",
    "当前页标记只是视觉层并且 aria-hidden，读屏器依靠 aria-current 判断位置。",
  ],
  en: {
    props: {
      page: "Current page, starting at 1; out-of-range values are clamped to the range.",
      pageCount: "Total number of pages; an empty nav is rendered when it is 0.",
      onPageChange: "The page number requested for navigation.",
      label: "Accessible name of the navigation landmark.",
    },
    a11y: [
      "The whole thing is a nav landmark with a label; page buttons are named “Page N” and the current page carries aria-current=\"page\".",
      "On the first and last pages the previous and next buttons are disabled rather than removed, so their position never shifts.",
      "Only five page numbers are rendered for any page count, so the tab order stays predictable; when the container narrows the row wraps instead of squeezing the buttons.",
      "The current page marker is purely visual and aria-hidden; screen readers rely on aria-current to determine position.",
    ],
  },
} satisfies ItemDocs;
