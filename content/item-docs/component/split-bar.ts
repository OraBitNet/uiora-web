import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "segments",
      description: "分段 { id, label, value, color? }；按 value 计算占比与宽度。",
    },
    {
      name: "title",
      description: "标题内容。",
    },
    {
      name: "description",
      description: "标题下方的补充说明。",
    },
    {
      name: "format",
      description: "数值格式化选项。",
    },
    {
      name: "unit",
      description: "追加在数值后的单位。",
    },
    {
      name: "totalLabel",
      description: "汇总数值的名称。",
    },
    {
      name: "hidden",
      description: "受控的隐藏分段 id 列表。",
    },
    {
      name: "defaultHidden",
      description: "非受控时的初始隐藏分段。",
    },
    {
      name: "onHiddenChange",
      description: "分段显隐变化时回调。",
    },
    {
      name: "legend",
      description: "是否显示分段图例。",
    },
    {
      name: "locale",
      description: "数字格式化的 locale。",
    },
    {
      name: "label",
      description: "根 figure 与条形组的可访问名称；缺省由标题推导。",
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
    "根节点是带 label（缺省由标题推导）的 figure；条形是 group（aria-roledescription 分段条），可聚焦并带键盘说明。",
    "方向键在分段间移动，Home 与 End 跳首末，Enter 或空格隐藏或恢复当前分段，Escape 清除高亮。",
    "分段显隐用 strikethrough 与低透明度配合图例 aria-pressed、aria-label 中的占比文字表达，不只靠颜色。",
    "隐藏表格列出各分段数值与占比，切换状态写入 aria-live 状态区域。",
    "reduced motion 下条形伸缩、越界抖动与提示浮层都关闭或即时完成。",
  ],
  en: {
    props: {
      segments: "Segments { id, label, value, color? }; shares and widths are derived from value.",
      title: "Title content.",
      description: "Supplementary note below the title.",
      format: "Number formatting options.",
      unit: "Unit appended after values.",
      totalLabel: "Name of the total value.",
      hidden: "Controlled list of hidden segment ids.",
      defaultHidden: "Initial hidden segments when uncontrolled.",
      onHiddenChange: "Called when segment visibility changes.",
      legend: "Whether to show the segment legend.",
      locale: "Locale for number formatting.",
      label: "Accessible name for the root figure and the bar group; derived from the title when omitted.",
      className: "Class name appended to the root node.",
      style: "Inline styles for the root node.",
    },
    a11y: [
      "The root is a figure with label (derived from the title when omitted); the bar is a focusable group (aria-roledescription split bar) with keyboard help.",
      "Arrow keys move between segments, Home and End jump to the first and last, Enter or Space hides or restores the current segment, and Escape clears the highlight.",
      "Segment visibility is conveyed by strikethrough and reduced opacity together with aria-pressed on the legend and the share text in aria-label, not by color alone.",
      "The hidden table lists the value and share of each segment; state changes are written to an aria-live status region.",
      "Under reduced motion, bar stretching, overshoot jitter, and the tooltip are disabled or complete instantly.",
    ],
  },
} satisfies ItemDocs;
