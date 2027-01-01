import type { ItemDocs } from "../types";

export default {
  a11y: [
    "四种侧栏都使用具名的 nav 或 section，当前页用 aria-current=\"page\"，折叠按钮用 aria-expanded 与 aria-keyshortcuts=\"[\"。",
    "工作区收藏支持拖拽排序时也保留键盘上移与下移入口，操作结果写入 polite 实时区域。",
    "文档树使用 aria-level、aria-expanded 与 roving tabindex，方向键在节点间移动，左右键折叠或展开分组。",
    "reduced motion 下宽度折叠、列表重排与树展开即时完成，只保留透明度变化。",
  ],
  en: {
    a11y: [
      "All four variants use a named nav or section, mark the current page with aria-current=\"page\", and expose the collapse control with aria-expanded and aria-keyshortcuts=\"[\".",
      "When workspace favorites support drag reordering, keyboard move-up and move-down entry points remain available and the result is written to a polite live region.",
      "The documentation tree uses aria-level, aria-expanded, and roving tabindex; arrow keys move between nodes and left/right collapse or expand groups.",
      "Under reduced motion, width collapse, list reordering, and tree expansion complete instantly with only opacity changes.",
    ],
  },
} satisfies ItemDocs;
