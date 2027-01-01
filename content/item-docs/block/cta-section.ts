import type { ItemDocs } from "../types";

export default {
  a11y: [
    "行动按钮或链接都有可读文字；横幅关闭按钮有 aria-label。",
    "演示态按钮在原地确认时用 aria-live 播报结果，不依赖颜色。",
    "横幅是带 aria-label 的 region，关闭后从可访问树移除。",
  ],
} satisfies ItemDocs;
