import type { ItemDocs } from "../types";

export default {
  a11y: [
    "表格使用 table、row、columnheader 与 cell 角色；自己的列高亮同时用背景与标题说明，不只靠颜色。",
    "仅看差异开关与显示列的选择是原生可聚焦控件；对比列选择用 aria-pressed 表达。",
    "横向滚动容器在有最大高度时是带名称的 region 且可聚焦，方向键可滚动。",
  ],
} satisfies ItemDocs;
