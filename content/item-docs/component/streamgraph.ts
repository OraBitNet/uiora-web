import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "时间轴数据点 { key, label, axisLabel?, values }；values 以序列 key 对应数值。",
    },
    {
      name: "series",
      description: "序列 { key, label, color? }；堆叠顺序中第一个可见序列居中。",
    },
    {
      name: "label",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "unit",
      description: "追加在读数后的单位。",
    },
    {
      name: "height",
      description: "绘图区高度，像素。",
    },
    {
      name: "offset",
      description: "堆叠基线：漂移居中、对称轮廓或贴轴。",
    },
    {
      name: "formatValue",
      description: "格式化读数与表格中的数值。",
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
      description: "序列开关变化时回调。",
    },
    {
      name: "onActiveChange",
      description: "激活数据点或序列变化时回调。",
    },
    {
      name: "legend",
      description: "是否显示序列开关行。",
    },
    {
      name: "directLabels",
      description: "空间足够时是否在图层内直接绘制序列名称。",
    },
    {
      name: "categoryLabel",
      description: "分类轴名称，用于说明与隐藏表格。",
    },
    {
      name: "emptyLabel",
      description: "无数据时的占位文案。",
    },
    {
      name: "className",
      description: "追加在根 figure 上的类名。",
    },
  ],
  a11y: [
    "图层容器是 group（aria-roledescription 流图），aria-label 内含完整键盘说明；图例是名为「序列开关」的按钮组。",
    "左右方向键按分类移动，上下方向键切换层，Home 与 End 跳到两端，Escape 清除。",
    "图例按钮用 aria-pressed 表达序列显隐；隐藏表格与 aria-live 给出当前分类各序列数值。",
    "序列除颜色外还有直接标签与图例名称；reduced motion 下图层展开与切换即时完成。",
  ],
  en: {
    props: {
      data: "Timeline data points { key, label, axisLabel?, values }; values map each series key to a number.",
      series: "Series { key, label, color? }; the first visible series in stacking order is centered.",
      label: "Accessible name for the whole chart, also used as the title of the hidden table.",
      unit: "Unit appended after the readout.",
      height: "Plot area height in pixels.",
      offset: "Stacking baseline: wiggle for a drifting center, silhouette for a symmetrical outline or zero to sit on the axis.",
      formatValue: "Formats the values in the readout and table.",
      hiddenSeries: "Controlled list of hidden series keys.",
      defaultHiddenSeries: "Initially hidden series when uncontrolled.",
      onHiddenSeriesChange: "Called when a series toggle changes.",
      onActiveChange: "Called when the active data point or series changes.",
      legend: "Whether to show the series toggle row.",
      directLabels: "Whether to draw series names directly on the layers when there is enough room.",
      categoryLabel: "Name of the category axis, used in the caption and hidden table.",
      emptyLabel: "Placeholder text when there is no data.",
      className: "Class name appended to the root figure.",
    },
    a11y: [
      "The layer container is a group (aria-roledescription “stream graph”) whose aria-label contains the full keyboard instructions; the legend is a button group named “Series toggles”.",
      "Left and right arrow keys move by category, up and down arrow keys switch layers, Home and End jump to either end, and Escape clears.",
      "Legend buttons express series visibility with aria-pressed; a hidden table and aria-live give the value of each series at the current category.",
      "Series are distinguished by direct labels and legend names as well as color; under reduced motion layer unfolding and switching complete instantly.",
    ],
  },
} satisfies ItemDocs;
