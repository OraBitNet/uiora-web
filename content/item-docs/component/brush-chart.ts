import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "按日期升序排列的点 { date, value }；至少两个点才能绘制。",
    },
    {
      name: "label",
      description: "整图名称，也是四个键盘滑块的名称前缀。",
    },
    {
      name: "unit",
      description: "追加在提示、朗读与隐藏表格数值后的单位。",
    },
    {
      name: "formatValue",
      description: "格式化数值。",
    },
    {
      name: "formatTick",
      description: "格式化纵轴刻度。",
    },
    {
      name: "formatDate",
      description: "格式化坐标轴、手柄与朗读中的日期；缺省为中文月日。",
    },
    {
      name: "annotations",
      description: "在主图上用第二序列色和文字标注的注释点。",
    },
    {
      name: "range",
      description: "受控窗口，[起点, 终点] 的 epoch 毫秒。",
    },
    {
      name: "defaultRange",
      description: "非受控时的初始窗口；缺省为完整区间。",
    },
    {
      name: "onRangeChange",
      description: "窗口变化时回调，单位为 epoch 毫秒。",
    },
    {
      name: "minSpan",
      description: "窗口最小跨度（终点减起点），毫秒；默认七天。",
    },
    {
      name: "height",
      description: "主图高度，像素。",
    },
    {
      name: "overviewHeight",
      description: "概览条高度，像素。",
    },
    {
      name: "emptyLabel",
      description: "数据不足时的占位文案。",
    },
    {
      name: "className",
      description: "追加在根 figure 上的类名。",
    },
    {
      name: "ref",
      description: "转发到根 figure 元素。",
    },
  ],
  a11y: [
    "主图读数、窗口、起点与终点是四个 role=\"slider\" 的焦点目标，名称由 label 加后缀构成。",
    "读数滑块用方向键逐点移动，Home 与 End 跳首尾；窗口滑块用方向键与 PageUp/PageDown 调整，起点和终点各自微调。",
    "窗口与手柄以 aria-valuetext 给出日期，拖动后写入 aria-live；隐藏表格列出窗口内数据。",
    "reduced motion 下窗口反选、曲线形变与手柄移动都即时完成。",
  ],
  en: {
    props: {
      data: "Points { date, value } sorted by ascending date; at least two points are required to draw.",
      label: "Chart name, also used as the name prefix for the four keyboard sliders.",
      unit: "Unit appended after values in the tooltip, announcements and hidden table.",
      formatValue: "Formats values.",
      formatTick: "Formats the vertical axis ticks.",
      formatDate: "Formats dates on the axes, handles and announcements; defaults to Chinese month and day.",
      annotations: "Annotation points marked on the main chart with the second series color and text.",
      range: "Controlled window as [start, end] in epoch milliseconds.",
      defaultRange: "Initial window when uncontrolled; defaults to the full range.",
      onRangeChange: "Called when the window changes, in epoch milliseconds.",
      minSpan: "Minimum window span (end minus start) in milliseconds; defaults to seven days.",
      height: "Main chart height in pixels.",
      overviewHeight: "Overview strip height in pixels.",
      emptyLabel: "Placeholder text when there is not enough data.",
      className: "Class name appended to the root figure.",
      ref: "Forwarded to the root figure element.",
    },
    a11y: [
      "The main readout, window, start and end are four focus targets with role=“slider”, named by label plus a suffix.",
      "The readout slider moves point by point with arrow keys, and Home and End jump to either end; the window slider adjusts with arrow keys and PageUp/PageDown, while start and end are fine-tuned individually.",
      "The window and handles give dates via aria-valuetext, dragging writes to aria-live, and a hidden table lists the data inside the window.",
      "Under reduced motion the window dimming, curve morphing and handle movement all complete instantly.",
    ],
  },
} satisfies ItemDocs;
