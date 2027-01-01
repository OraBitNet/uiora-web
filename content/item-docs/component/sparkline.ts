import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "折线数值，按时间从旧到新。",
    },
    {
      name: "label",
      description: "序列的可访问名称。",
    },
    {
      name: "value",
      description: "头部展示的当前值；缺省取最后一个点。",
    },
    {
      name: "change",
      description: "相对上一周期的变化，按小数传入（0.12 读作 12%）；正负决定变化标签的方向与颜色。",
    },
    {
      name: "tone",
      description: "线条颜色；状态色同时作用于变化标签。",
    },
    {
      name: "width",
      description: "未测量前首次渲染使用的备用宽度，像素。",
    },
    {
      name: "height",
      description: "绘图区高度，像素。",
    },
    {
      name: "labels",
      description: "每个点的标签，显示在提示中并被读数器朗读。",
    },
    {
      name: "formatValue",
      description: "格式化所有数值；缺省保留最多两位小数。",
    },
    {
      name: "area",
      description: "是否填充折线下方的面积。",
    },
    {
      name: "interactive",
      description: "启用悬停、拖拽与键盘读数；关闭后只作为静态缩略图。",
    },
    {
      name: "className",
      description: "追加在根 figure 上的类名。",
      type: "string",
    },
  ],
  a11y: [
    "figure 使用 label 作为可访问名称，折线本身 aria-hidden，读数由头部文本与隐藏摘要提供。",
    "interactive 为 true 时渲染 role=\"slider\"，方向键、Home 与 End 移动，Escape 清除，aria-valuetext 给出点位与数值。",
    "没有 labels 时 aria-valuetext 只读数值，需要上下文时请补齐 labels。",
    "变化量同时用正负号与方向色表达，不只依赖颜色；reduced motion 下折线与填充直接呈现最终状态。",
  ],
  en: {
    props: {
      data: "Line values ordered from oldest to newest.",
      label: "Accessible name for the series.",
      value: "Current value shown in the header; defaults to the last point.",
      change: "Change from the previous period, passed as a fraction (0.12 reads as 12%); the sign sets the direction and color of the change label.",
      tone: "Line color; status tones also drive the change label.",
      width: "Fallback width in pixels used for the first render before measuring.",
      height: "Plot area height in pixels.",
      labels: "Label for each point, shown in the tooltip and read aloud by the readout.",
      formatValue: "Formats all values; defaults to at most two decimal places.",
      area: "Whether to fill the area below the line.",
      interactive: "Enables hover, drag and keyboard readout; when off the chart is a static thumbnail only.",
      className: "Class name appended to the root figure.",
    },
    a11y: [
      "The figure uses label as its accessible name, the line itself is aria-hidden, and the header text plus a hidden summary provide the readout.",
      "When interactive is true it renders role=“slider”; arrow keys, Home and End move, Escape clears, and aria-valuetext gives the point and value.",
      "Without labels, aria-valuetext only reads the value; add labels when context is needed.",
      "The change is conveyed by both sign and directional color, not by color alone; under reduced motion the line and fill render directly in their final state.",
    ],
  },
} satisfies ItemDocs;
