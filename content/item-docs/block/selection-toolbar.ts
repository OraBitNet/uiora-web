import type { ItemDocs } from "../types";

export default {
  a11y: [
    "工具条是 role=\"toolbar\" 并带可访问名称，只在实际有选中项时挂载，避免空工具条进入 Tab 顺序。",
    "计数区对读屏器隐藏，另用 role=\"status\" 的 live region 播报选中数量与单复数。",
    "每个批量操作都是原生按钮，破坏性操作同时有颜色与文字；清除按钮提供可读名称并把焦点交回集合。",
    "reduced motion 下数字滚动、单复数宽度与工具条升降即时完成。",
  ],
  en: {
    a11y: [
      "The bar is role=\"toolbar\" with an accessible name and mounts only while items are selected, so an empty bar never enters the Tab order.",
      "The visible count is hidden from screen readers; a role=\"status\" live region announces the selected count with correct singular or plural wording.",
      "Every bulk action is a native button, destructive actions pair color with text, and the clear button has a readable name and returns focus to the collection.",
      "Under reduced motion, number rolling, plural width, and bar lift complete instantly.",
    ],
  },
} satisfies ItemDocs;
