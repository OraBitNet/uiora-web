import type { ItemDocs } from "../types";

export default {
  a11y: [
    "根节点是带标题的 section，分区导航使用 roving tabindex，方向键与 Home/End 在分区之间移动。",
    "资料、通知、安全与账单字段都使用可见 label；开关、复选框与下拉沿用基础组件的可访问语义。",
    "底部保存栏统计已修改字段数，保存与放弃结果通过 polite 实时区域播报，颜色不是唯一提示。",
    "Ctrl+S 或 Cmd+S 保存：Windows 与 Linux 使用 Ctrl+S，macOS 使用 Cmd+S，浏览器默认保存对话框会被拦截。",
    "reduced motion 下取消指示条滑动与保存栏变形，字段与按钮保持完整键盘可达。",
  ],
} satisfies ItemDocs;
