import type { ItemDocs } from "../types";

export default {
  a11y: [
    "原因卡片组成 role=\"radiogroup\"，选中状态用 aria-checked 表达；暂停月数是 role=\"spinbutton\"，aria-valuetext 包含恢复日期。",
    "最终确认通过 hold-to-confirm 完成，键盘按住 Space 或 Enter 即可，提前松开回退。",
    "方案变化与最终结果通过 polite 状态区域播报，价格与影响范围配有可读文本。",
    "reduced motion 下步骤切换改为淡入，价格数字直接替换，按住进度仍完整可见。",
  ],
} satisfies ItemDocs;
