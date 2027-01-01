import type { ItemDocs } from "../types";

export default {
  a11y: [
    "图表是带可读摘要的图片，键盘游标可以逐日移动；每张计量表使用 meter 角色，并在数值文本中说明接近或超出限额。",
    "警告同时使用图标、文字与颜色，发票状态用圆点加标签；升级面板是模态 dialog，Tab 被限制在内部，关闭后焦点回到套餐卡。",
    "确认面板明确说明预览不会真实扣款；升级成功与下载状态通过实时区域播报。",
    "reduced motion 下取消绘制、填充 stagger 与面板飞行，只保留短淡入。",
  ],
} satisfies ItemDocs;
