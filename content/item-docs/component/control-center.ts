import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "focusModes",
      description: "专注模式列表；defaultMinutes 是打开详情时的初始时长。",
    },
    {
      name: "channels",
      description: "可开关的频道列表。",
    },
    {
      name: "people",
      description: "快捷查看的成员。",
    },
    {
      name: "defaultVolume",
      description: "初始音量 0 到 1。",
    },
    {
      name: "defaultTextSize",
      description: "初始显示大小 0 到 1。",
    },
    {
      name: "formatTime",
      description: "当前时间的格式化函数。",
    },
    {
      name: "onStateChange",
      description: "任意设置变化时回调。",
    },
    {
      name: "label",
      description: "面板可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "磁贴是带 aria-pressed 的切换按钮；带箭头的磁贴使用 aria-haspopup=dialog，打开后焦点被限制在对话框内。",
    "音量、显示大小与专注时长都是 slider，提供格式化 aria-valuetext；频道开关使用 switch 语义。",
    "专注模式是 radiogroup；关闭详情后焦点回到对应磁贴。",
    "reduced motion 下磁贴形变改为淡入淡出，滑杆不再回弹。",
  ],
} satisfies ItemDocs;
