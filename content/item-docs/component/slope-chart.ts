import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "对比项 { key, label, start, end, color? }；key 跨更新保持不变。",
    },
    {
      name: "label",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "startLabel",
      description: "起点一列的标题。",
    },
    {
      name: "endLabel",
      description: "终点一列的标题。",
    },
    {
      name: "formatValue",
      description: "格式化标签、提示与表格中的数值。",
    },
    {
      name: "formatChange",
      description: "格式化带符号的变化量；缺省为带正负号的数字。",
    },
    {
      name: "height",
      description: "绘图区高度，像素；缺省每行 44。",
    },
    {
      name: "highlightKey",
      description: "无激活项时保持强调的项 key。",
    },
    {
      name: "activeKey",
      description: "受控的激活项 key。",
    },
    {
      name: "onActiveChange",
      description: "激活项变化时回调。",
    },
    {
      name: "ranks",
      description: "是否显示名次箭头与数字。",
    },
    {
      name: "emptyLabel",
      description: "无数据时的占位文案。",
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
    "figure 以 label 命名；绘图区是 group（aria-roledescription 斜率图），aria-label 内含方向键说明。",
    "上下或左右方向键切换项，Home 与 End 跳首尾，Enter 或空格选中最靠前的项，Escape 清除。",
    "隐藏表格列出名称、起止值与变化值，选中项同时写入 aria-live。",
    "名次用箭头与数字双重表达，序列之间除颜色外还有文字标签与数值。",
    "reduced motion 下线条展开、标签位移与提示浮层即时完成。",
  ],
  en: {
    props: {
      data: "Comparison item { key, label, start, end, color? }; key stays stable across updates.",
      label: "Accessible name for the whole chart, also the title of the hidden table.",
      startLabel: "Column heading for the start values.",
      endLabel: "Column heading for the end values.",
      formatValue: "Formats values in labels, tooltips, and the table.",
      formatChange: "Formats the signed change; defaults to a number with its sign.",
      height: "Plot height in pixels; defaults to 44 per row.",
      highlightKey: "Key of the item kept emphasized when no item is active.",
      activeKey: "Controlled key of the active item.",
      onActiveChange: "Called when the active item changes.",
      ranks: "Whether to show rank arrows and numbers.",
      emptyLabel: "Placeholder text shown when there is no data.",
      className: "Class name appended to the root figure.",
      ref: "Forwarded to the root figure element.",
    },
    a11y: [
      "The figure is named by label; the plot is a group (aria-roledescription slope chart) whose aria-label explains the arrow keys.",
      "Up and down or left and right arrow keys move between items, Home and End jump to the first and last, Enter or Space selects the frontmost item, and Escape clears.",
      "The hidden table lists names, start and end values, and changes; the selected item is also written to an aria-live region.",
      "Ranks are conveyed by both arrows and numbers, and series differ by text labels and values as well as color.",
      "Under reduced motion, line expansion, label movement, and the tooltip complete instantly.",
    ],
  },
} satisfies ItemDocs;
