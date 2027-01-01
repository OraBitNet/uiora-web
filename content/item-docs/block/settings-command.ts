import type { ItemDocs } from "../types";

export default {
  a11y: [
    "搜索面板是模态 dialog，搜索框是 combobox，结果是 listbox；遮罩点击可关闭，Escape 关闭后焦点回到搜索框。",
    "每一行用设置标签作为控件名称，并用提示与校验错误补充描述；未保存的分区与行同时显示圆点和视觉隐藏的 Edited 文本。",
    "polite 状态区域播报跳转、保存、放弃与校验问题；保存被无效字段阻止时会跳到第一条无效行。",
    "reduced motion 下面板不再飞行，滚动即时完成，行高亮只保留一次柔和脉冲。",
  ],
} satisfies ItemDocs;
