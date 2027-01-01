import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "数据点 { key, label, axisLabel?, values }；values 以序列 key 对应数值，缺失值在折线上留空。",
    },
    {
      name: "series",
      description: "序列 { key, label, color?, dashed?, area? }；key 与每个数据点 values 的字段同名。",
    },
    {
      name: "label",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      description: "追加在每个数值后的单位，例如 人。",
    },
    {
      name: "height",
      description: "绘图区高度，像素。",
    },
    {
      name: "formatValue",
      description: "格式化读数栏、提示与表格中的数值。",
    },
    {
      name: "formatTick",
      description: "格式化 y 轴刻度；缺省为紧凑数字。",
    },
    {
      name: "hiddenSeries",
      description: "受控的隐藏序列 key 列表。",
    },
    {
      name: "defaultHiddenSeries",
      description: "非受控时的初始隐藏序列。",
    },
    {
      name: "onHiddenSeriesChange",
      description: "图例切换隐藏状态时回调。",
    },
    {
      name: "onActiveChange",
      description: "键盘或指针移动读数点时回调；清除时两个参数都为 null。",
    },
    {
      name: "loading",
      description: "变暗并显示占位网格，同时播报加载状态。",
    },
    {
      name: "emptyLabel",
      description: "无数据时的占位文案。",
    },
    {
      name: "legend",
      description: "是否显示可点击图例；缺省在两组及以上序列时显示。",
    },
    {
      name: "categoryLabel",
      description: "分类轴名称，用于数值文本与表格表头。",
    },
    {
      name: "curve",
      description: "折线插值方式：平滑或直线。",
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
    "整图是带 label 的 figure；绘图区是只读 slider，aria-valuetext 读出当前分类与各序列数值。",
    "左右或上下方向键移动读数点，Home 与 End 跳到首尾，Escape 清除；悬停与键盘共享同一读数。",
    "图例是按钮组，aria-pressed 表达序列是否显示；虚线样式与图例文字提供颜色之外的线索。",
    "隐藏表格列出每个分类的完整数值，键盘读数同时写入 aria-live；loading 时播报加载状态。",
    "reduced motion 下折线展开、点高亮与提示浮层全部即时完成。",
  ],
  en: {
    props: {
      data: "Data points { key, label, axisLabel?, values }; values map each series key to a number, and missing values leave gaps in the line.",
      series: "Series { key, label, color?, dashed?, area? }; each key matches a field in the values of every data point.",
      label: "Accessible name for the whole chart, also used as the title of the hidden table.",
      unit: "Unit appended after each value, for example people.",
      height: "Plot area height in pixels.",
      formatValue: "Formats the values in the readout bar, tooltip and table.",
      formatTick: "Formats the y-axis ticks; defaults to compact numbers.",
      hiddenSeries: "Controlled list of hidden series keys.",
      defaultHiddenSeries: "Initially hidden series when uncontrolled.",
      onHiddenSeriesChange: "Called when a legend toggle changes the hidden state.",
      onActiveChange: "Called when the keyboard or pointer moves the readout point; both arguments are null when cleared.",
      loading: "Dims the chart, shows a placeholder grid and announces the loading state.",
      emptyLabel: "Placeholder text when there is no data.",
      legend: "Whether to show the clickable legend; defaults to showing it when there are two or more series.",
      categoryLabel: "Name of the category axis, used in value text and table headers.",
      curve: "Line interpolation: smooth or straight.",
      className: "Class name appended to the root figure.",
      ref: "Forwarded to the root figure element.",
    },
    a11y: [
      "The whole chart is a figure with a label; the plot area is a read-only slider whose aria-valuetext reads the current category and each series value.",
      "Left and right or up and down arrow keys move the readout point, Home and End jump to the first and last, Escape clears; hover and keyboard share the same readout.",
      "The legend is a button group where aria-pressed states whether a series is visible; dashed styling and legend text provide cues beyond color.",
      "A hidden table lists the full values for each category, keyboard readouts are also written to aria-live, and the loading state is announced when loading.",
      "Under reduced motion the line draw-in, point highlight and tooltip all complete instantly.",
    ],
  },
} satisfies ItemDocs;
