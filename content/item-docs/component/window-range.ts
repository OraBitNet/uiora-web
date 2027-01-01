import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "窗口背后的序列，从 min 到 max 均匀铺开，传新数组即可换一条曲线。",
    },
    {
      name: "value",
      description: "受控窗口 [开始, 结束]，与 onValueChange 配对使用。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始窗口，默认取最后四分之一。",
    },
    {
      name: "onValueChange",
      description: "拖动、滑行或按键改变窗口时调用。",
    },
    {
      name: "onValueCommit",
      description: "窗口停稳后调用一次，适合拉取报表数据。",
    },
    {
      name: "min",
      description: "定义域起点。",
    },
    {
      name: "max",
      description: "定义域终点，默认取最后一个数据下标。",
    },
    {
      name: "step",
      description: "两端吸附的步长，从 min 算起。",
      defaultNote: "1",
    },
    {
      name: "largeStep",
      description: "PageUp、PageDown 与 Shift 加方向键的步长。",
    },
    {
      name: "minSpan",
      description: "窗口最窄宽度（结束减开始）。",
    },
    {
      name: "maxSpan",
      description: "窗口最宽宽度。",
    },
    {
      name: "format",
      description: "格式化起止读数与读屏播报，例如把日期下标格式化为 Aug 31。",
    },
    {
      name: "formatSpan",
      description: "格式化中间的跨度读数，传 null 隐藏。",
    },
    {
      name: "ticks",
      description: "图表下方的刻度标签，例如每月一号。",
    },
    {
      name: "label",
      description: "分组名称，并作为三个滑钮名称的前缀。",
    },
    {
      name: "live",
      description: "在最新数据点上显示呼吸圆点，表示数据仍在写入。",
    },
    {
      name: "accent",
      description: "窗口边框的颜色；曲线与端点仍使用第一组序列色。",
    },
    {
      name: "height",
      description: "图表高度，取值 64 到 240。",
    },
    {
      name: "disabled",
      description: "禁用整个控件。",
      defaultNote: "false",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "style",
      description: "根节点的内联样式。",
    },
  ],
  a11y: [
    "容器是带 label 的 role=\"group\"，内部有三个可聚焦的 role=\"slider\"：起点、窗口与终点。",
    "起点与终点的 aria-valuemin / aria-valuemax 会随 minSpan 与 maxSpan 收窄；窗口播报「开始到结束」的区间。",
    "图表、边框与滚动读数都隐藏，数值由三个滑钮播报；键盘在边界处会给出可见的顶住反馈。",
    "Tab 在起点、窗口、终点之间移动，方向键移动单个边界或整体平移，Home 与 End 回到定义域两端。",
  ],
  en: {
    props: {
      data: "Series behind the window, spread evenly from min to max; pass a new array to swap the curve.",
      value: "Controlled window [start, end], used together with onValueChange.",
      defaultValue: "Initial window when uncontrolled; defaults to the last quarter.",
      onValueChange: "Called when the window changes by dragging, sliding or keyboard.",
      onValueCommit: "Called once after the window settles; suitable for fetching report data.",
      min: "Start of the domain.",
      max: "End of the domain; defaults to the index of the last data point.",
      step: "Snap step for both edges, counted from min.",
      largeStep: "Step for PageUp, PageDown and Shift plus arrow keys.",
      minSpan: "Narrowest width of the window (end minus start).",
      maxSpan: "Widest width of the window.",
      format: "Formats the start and end readouts and the screen reader announcement, for example turning a date index into Aug 31.",
      formatSpan: "Formats the span readout in the middle; pass null to hide it.",
      ticks: "Tick labels below the chart, such as the first day of each month.",
      label: "Group name, also used as a prefix for the names of the three thumbs.",
      live: "Shows a breathing dot on the latest data point to indicate data is still being written.",
      accent: "Color of the window border; the curve and end points still use the first series color.",
      height: "Chart height, from 64 to 240.",
      disabled: "Disables the whole control.",
      className: "Class name appended to the root node.",
      style: "Inline styles for the root node.",
    },
    a11y: [
      "The container is a role=\"group\" with a label, and it holds three focusable role=\"slider\" elements: start, window and end.",
      "aria-valuemin / aria-valuemax of the start and end edges narrow according to minSpan and maxSpan; the window announces the “start to end” range.",
      "The chart, the border and the scrolling readouts are all hidden; values are announced by the three thumbs, and at the boundaries the keyboard gives visible feedback that the edge is blocked.",
      "Tab moves between start, window and end, arrow keys move a single edge or pan the whole window, and Home and End return to the ends of the domain.",
    ],
  },
} satisfies ItemDocs;
