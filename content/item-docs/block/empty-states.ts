import type { ItemDocs } from "../types";

export default {
  a11y: [
    "标签条是 tablist，每个标签是 tab，并通过 aria-controls 与 aria-labelledby 与对应 tabpanel 关联；只有当前标签在 Tab 顺序内。",
    "左右方向键与 Home/End 在标签之间移动，Enter 或 Space 切换场景。",
    "插画带 aria-label 描述场景，场景标题与说明组成可读文案；主操作仍是原生按钮。",
    "切换场景与操作结果通过 polite 实时区域播报，reduced motion 下插画形变直接跳变。",
  ],
  en: {
    a11y: [
      "The tab strip is a tablist; each tab is connected to its tabpanel through aria-controls and aria-labelledby, and only the current tab is in the Tab order.",
      "Left and right arrows plus Home/End move between tabs, and Enter or Space switches the scene.",
      "The illustration has an aria-label describing the scene; the heading and description form readable copy, and the main action stays a native button.",
      "Scene changes and action results are announced through a polite live region; under reduced motion the illustration morph jumps straight to its target.",
    ],
  },
} satisfies ItemDocs;
