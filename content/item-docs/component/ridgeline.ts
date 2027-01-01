import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "series",
      description: "分布序列 { id, label, values }，自上而下绘制，values 为原始观测值。",
    },
    {
      name: "label",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      description: "追加到每个读数后的单位，例如 ms。",
    },
    {
      name: "formatValue",
      description: "覆盖默认的数值加单位格式化。",
    },
    {
      name: "domain",
      description: "共享的横轴范围；缺省为所有观测值的合并范围。",
    },
    {
      name: "overlap",
      description: "山脊峰高，以行高为单位。",
    },
    {
      name: "rowHeight",
      description: "两条山脊基线之间的垂直距离，像素。",
    },
    {
      name: "bandwidth",
      description: "高斯核带宽；缺省按每条序列的 Silverman 规则计算。",
    },
    {
      name: "tint",
      description: "是否按中位数着色，由浅到深对应序列色。",
    },
    {
      name: "active",
      description: "受控的抬升序列 id。",
    },
    {
      name: "defaultActive",
      description: "非受控时的初始抬升序列。",
    },
    {
      name: "onActiveChange",
      description: "抬升序列变化时回调。",
    },
    {
      name: "emptyLabel",
      description: "无有效观测值时的占位文案。",
    },
    {
      name: "className",
      description: "追加在根 figure 上的类名。",
    },
  ],
  a11y: [
    "figure 以 label 命名；绘图区是 group（aria-roledescription 山脊图），aria-label 说明上下切换、左右读数与 Escape。",
    "上下方向键切换山脊，PageUp 与 PageDown 跳五条，左右方向键沿线读数，Home 与 End 跳到两端，Escape 收起。",
    "隐藏表格给出每条分布的中位数、四分位、极值与样本数，激活序列写入 aria-live。",
    "按中位数着色时同时给出数值与中线，不只靠深浅；无有效数据时读出 emptyLabel。",
    "reduced motion 下路径变形、抬升与提示浮层即时完成。",
  ],
  en: {
    props: {
      series: "Distribution series { id, label, values }, drawn from top to bottom, where values are raw observations.",
      label: "Accessible name for the whole chart, also the title of the hidden table.",
      unit: "Unit appended to each reading, such as ms.",
      formatValue: "Overrides the default value-plus-unit formatting.",
      domain: "Shared horizontal domain; defaults to the combined range of all observations.",
      overlap: "Ridge peak height, in units of row height.",
      rowHeight: "Vertical distance between two ridge baselines, in pixels.",
      bandwidth: "Gaussian kernel bandwidth; defaults to the Silverman rule per series.",
      tint: "Whether to tint by median, from light to dark within the series color.",
      active: "Controlled id of the lifted series.",
      defaultActive: "Initial lifted series when uncontrolled.",
      onActiveChange: "Called when the lifted series changes.",
      emptyLabel: "Placeholder text shown when there are no valid observations.",
      className: "Class name appended to the root figure.",
    },
    a11y: [
      "The figure is named by label; the plot is a group (aria-roledescription ridgeline chart) whose aria-label explains up and down switching, left and right reading, and Escape.",
      "Up and down arrow keys switch ridges, PageUp and PageDown jump five, left and right arrow keys read along the line, Home and End jump to either end, and Escape collapses.",
      "The hidden table gives the median, quartiles, extremes, and sample count of each distribution; the active series is written to aria-live.",
      "Median tinting comes with the value and a center line, so shades are not the only cue; emptyLabel is read when there is no valid data.",
      "Under reduced motion, path morphing, lifting, and the tooltip complete instantly.",
    ],
  },
} satisfies ItemDocs;
