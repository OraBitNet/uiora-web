import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "分类 { key, label, value, color? }；每格代表总体的等分份额。",
    },
    {
      name: "label",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      description: "追加在数值后的单位。",
    },
    {
      name: "formatValue",
      description: "格式化图例与表格中的数值。",
    },
    {
      name: "rows",
      description: "网格行数。",
    },
    {
      name: "columns",
      description: "网格列数。",
    },
    {
      name: "accentKey",
      description: "使用强调色的分类 key；缺省为第一个分类。",
    },
    {
      name: "activeKey",
      description: "受控的激活分类 key。",
    },
    {
      name: "defaultActiveKey",
      description: "非受控时的初始激活分类。",
    },
    {
      name: "onActiveChange",
      description: "激活分类变化时回调。",
    },
    {
      name: "legend",
      description: "是否显示分类图例。",
    },
    {
      name: "decimals",
      description: "占比文字保留的小数位。",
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
    "整组是 group（aria-roledescription 华夫图），可聚焦，说明段落告知逐格浏览方式。",
    "方向键逐格移动（上下相邻格、左右相邻列），PageUp 与 PageDown 跳到上一或下一分类的首格，Home 与 End 跳首末格，Escape 清除。",
    "隐藏表格列出各分类占比，等级与选中状态以 aria-label 文本和表格表达，不只靠色块深浅。",
    "reduced motion 下格子填充与高亮动画直接切换。",
  ],
  en: {
    props: {
      data: "Categories { key, label, value, color? }; each cell represents an equal share of the total.",
      label: "Accessible name for the whole chart, also used as the title of the hidden table.",
      unit: "Unit appended after values.",
      formatValue: "Formats the values in the legend and table.",
      rows: "Number of grid rows.",
      columns: "Number of grid columns.",
      accentKey: "Category key that uses the accent color; defaults to the first category.",
      activeKey: "Controlled active category key.",
      defaultActiveKey: "Initially active category when uncontrolled.",
      onActiveChange: "Called when the active category changes.",
      legend: "Whether to show the category legend.",
      decimals: "Number of decimal places kept in the share text.",
      emptyLabel: "Placeholder text when there is no data.",
      className: "Class name appended to the root figure.",
      ref: "Forwarded to the root figure element.",
    },
    a11y: [
      "The whole group is a group (aria-roledescription “waffle chart”) that is focusable, and an instruction paragraph explains how to browse cell by cell.",
      "Arrow keys move cell by cell (up and down to adjacent cells, left and right to adjacent columns), PageUp and PageDown jump to the first cell of the previous or next category, Home and End jump to the first and last cell, and Escape clears.",
      "A hidden table lists the share of each category; tiers and selection are conveyed by aria-label text and the table, not by block shade alone.",
      "Under reduced motion the cell fill and highlight switch directly.",
    ],
  },
} satisfies ItemDocs;
