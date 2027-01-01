import type { ItemDocs } from "../types";

export default {
  a11y: [
    "手风琴触发器用 aria-expanded 与 aria-controls 关联答案面板，答案面板用 region 命名。",
    "搜索变体的输入框有 label，结果数量写入礼貌实时区域；分类是带 aria-pressed 的按钮。",
    "展开状态与筛选结果的变化不移动键盘焦点，Tab 顺序保持稳定。",
  ],
} satisfies ItemDocs;
