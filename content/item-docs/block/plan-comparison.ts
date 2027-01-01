import type { ItemDocs } from "../types";

export default {
  a11y: [
    "计费周期是带 label 的分段控件，左右方向键切换；仅看差异开关是原生 switch，可用 Space 切换。",
    "对比矩阵使用 table、row、columnheader 与 cell 角色并带 aria-label；价格为等宽数字，变化时礼貌播报。",
    "选择套餐按钮用 aria-pressed 表示选中，选中状态同时改变背景与底部指示条；展开按钮用 aria-expanded 与 aria-controls。",
  ],
} satisfies ItemDocs;
