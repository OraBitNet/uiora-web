import type { ItemDocs } from "../types";

export default {
  a11y: [
    "每道题是按其标题命名的 radiogroup，选项是带 aria-checked 与 aria-keyshortcuts 的 radio，整组只有一个 Tab 停点。",
    "进度条是 progressbar 并给出百分比；每一步切换后焦点移到新步骤的选中项或第一个选项。",
    "选项、清单状态与结果都通过 polite 实时区域播报，清单的完成、失败与等待状态同时使用图标和文字。",
    "reduced motion 下取消上浮、高度弹簧与自动演示，保留交叉淡入与全部终态。",
  ],
} satisfies ItemDocs;
