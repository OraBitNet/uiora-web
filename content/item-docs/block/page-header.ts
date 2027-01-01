import type { ItemDocs } from "../types";

export default {
  a11y: [
    "根节点是带名称的 section，项目标签使用 Radix Tabs 的 tablist、tab 与 tabpanel 语义，标签计数对读屏器隐藏。",
    "面包屑是带 aria-label 的导航，最后一项用 aria-current=\"page\"；更多操作菜单由 Radix 提供 menuitem 与焦点管理。",
    "Follow 按钮用 aria-pressed 表达关注状态；滚动收起只改变视觉密度，不隐藏当前焦点或读屏内容。",
    "状态消息写入 polite 实时区域；reduced motion 下进度条与折叠过渡即时完成。",
  ],
  en: {
    a11y: [
      "The root is a labelled section; project tabs use Radix Tabs tablist, tab, and tabpanel semantics, while tab counts are hidden from screen readers.",
      "The breadcrumb is a named navigation and the final item uses aria-current=\"page\"; the more-actions menu comes from Radix with menuitem roles and focus management.",
      "The Follow button exposes its state with aria-pressed; scroll condensation changes visual density only and never hides the focused control or screen-reader content.",
      "Status messages go to a polite live region; under reduced motion the progress fill and condensation complete instantly.",
    ],
  },
} satisfies ItemDocs;
