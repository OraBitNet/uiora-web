import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "柱数据 { key, label, axisLabel?, value }；key 用于跨更新匹配同一根柱。",
    },
    {
      name: "label",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "period",
      description: "标题下方的说明，例如日期范围。",
    },
    {
      name: "unit",
      description: "追加在数值后的单位。",
    },
    {
      name: "averageLabel",
      description: "均值线的文字标签。",
    },
    {
      name: "valueLabel",
      description: "汇总数值的名称，也是表格表头。",
    },
    {
      name: "categoryLabel",
      description: "分类轴名称，用于读数文本与表格表头。",
    },
    {
      name: "showAverage",
      description: "是否绘制均值的虚线。",
    },
    {
      name: "height",
      description: "绘图区高度，像素。",
    },
    {
      name: "formatValue",
      description: "格式化汇总、读数与表格中的数值。",
    },
    {
      name: "className",
      description: "追加在根 figure 上的类名。",
      type: "string",
    },
    {
      name: "ref",
      description: "转发到根 figure 元素。",
      type: "Ref<HTMLElement>",
    },
  ],
  a11y: [
    "整图是带 label 的 figure；柱状 SVG 以 role=\"img\" 和一段摘要文字给出总量与均值。",
    "柱状区是只读 slider，方向键、Home 与 End 移动选中柱，Escape 清除，aria-valuetext 读出分类与数值。",
    "均值线用虚线加文字标签区分，不只依赖颜色；showAverage 关闭时该线整体移除。",
    "隐藏表格列出每根柱的数值，选中项同时写入 aria-live。",
    "reduced motion 下柱体生长与高亮过渡立即完成。",
  ],
  en: {
    props: {
      data: "Bar data { key, label, axisLabel?, value }; key matches the same bar across updates.",
      label: "Accessible name for the whole chart, also used as the title of the hidden table.",
      period: "Caption below the title, such as the date range.",
      unit: "Unit appended after values.",
      averageLabel: "Text label for the average line.",
      valueLabel: "Name of the aggregate value, also used as the table header.",
      categoryLabel: "Name of the category axis, used in readout text and table headers.",
      showAverage: "Whether to draw the dashed average line.",
      height: "Plot area height in pixels.",
      formatValue: "Formats the values in the summary, readout and table.",
      className: "Class name appended to the root figure.",
      ref: "Forwarded to the root figure element.",
    },
    a11y: [
      "The whole chart is a figure with a label; the bar SVG uses role=“img” and a summary sentence to give the total and average.",
      "The bar area is a read-only slider; arrow keys, Home and End move the selected bar, Escape clears, and aria-valuetext reads the category and value.",
      "The average line is distinguished by dashes plus a text label, not by color alone; when showAverage is off the line is removed entirely.",
      "A hidden table lists the value of each bar, and the selected item is also written to aria-live.",
      "Under reduced motion the bar growth and highlight transitions complete instantly.",
    ],
  },
} satisfies ItemDocs;
