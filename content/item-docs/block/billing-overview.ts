import type { ItemDocs } from "../types";

export default {
  a11y: [
    "套餐选择器是 role=\"radiogroup\"，每个套餐是 role=\"radio\" 按钮，不可用套餐带 disabled。",
    "价格报价在 polite 实时区域更新，确认、保存与下载结果通过状态区域播报。",
    "用量条是 meter 角色并提供可读的数值文本，发票状态同时显示圆点与文字，不依赖颜色。",
    "reduced motion 下套餐卡变形、数字滚动与用量填充即时完成。",
  ],
} satisfies ItemDocs;
