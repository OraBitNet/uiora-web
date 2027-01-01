import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "points",
      description: "按时间升序的读数 { t, value, anomaly? }；新读数会把可见窗口向前滚动。",
    },
    {
      name: "label",
      description: "描述测量对象，用作图表、控件与隐藏表格名称。",
    },
    {
      name: "unit",
      description: "追加在读数后的单位。",
    },
    {
      name: "windowMs",
      description: "可见时间跨度，毫秒。",
    },
    {
      name: "interval",
      description: "读数之间的预期毫秒数，用于滚动节奏与时间刻度。",
    },
    {
      name: "height",
      description: "绘图区高度，像素。",
    },
    {
      name: "formatValue",
      description: "格式化读数与提示中的数值。",
    },
    {
      name: "formatTime",
      description: "格式化时间刻度。",
    },
    {
      name: "paused",
      description: "受控的暂停状态。",
    },
    {
      name: "defaultPaused",
      description: "非受控时的初始暂停状态。",
    },
    {
      name: "onPausedChange",
      description: "暂停状态变化时回调。",
    },
    {
      name: "pauseOnHover",
      description: "指针停在图上时冻结视图，方便读数。",
    },
    {
      name: "min",
      description: "固定数值轴下端。",
    },
    {
      name: "max",
      description: "固定数值轴上端。",
    },
    {
      name: "emptyLabel",
      description: "尚无读数时的占位文案。",
    },
    {
      name: "ref",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      description: "追加在根元素上的类名。",
    },
  ],
  a11y: [
    "实时折线是带可访问名称的 figure；绘图区可聚焦，空格键暂停或继续，方向键在读数之间移动，Escape 清除读数。",
    "指针悬停可冻结读数；PageUp、PageDown 每次移动十个采样点，Escape 回到实时窗口。",
    "礼貌实时区域只播报异常和键盘选中的读数，避免连续更新打断阅读。",
    "reduced motion 下取消滚动补间，只保留必要的即时更新。",
  ],
} satisfies ItemDocs;
