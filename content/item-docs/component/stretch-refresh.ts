import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "className",
      description: "根节点附加样式类名。",
    },
  ],
  a11y: [
    "内容视口是可聚焦区域，由固定标题命名；刷新按钮保留原生键盘操作，并带有明确的 aria-label。",
    "刷新中在视口上设置 aria-busy；Refreshing、待释放、完成与失败结果同时通过礼貌 live region 播报。",
    "指针拖拽、触摸下拉和触控板向上回弹共用同一阈值；拖拽后的误触点击会被抑制。",
    "减少动效时取消旋转与弹簧位移，直接更新线条、状态和条目位置。",
  ],
} satisfies ItemDocs;
