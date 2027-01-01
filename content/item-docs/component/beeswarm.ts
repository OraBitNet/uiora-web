import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "数据点 { id, label, category, values, groups? }；id 保持稳定，指标或分组变化时圆点会平滑移动到新位置。",
    },
    {
      name: "metrics",
      description: "可切换的指标 { key, label, scale?, format?, formatTick? }；key 对应每个数据点 values 中的字段。",
    },
    {
      name: "metric",
      description: "当前指标 key。",
    },
    {
      name: "categories",
      description: "分类 { key, label, color? }；key 对应数据点的 category。",
    },
    {
      name: "groupBy",
      description: "按数据点 groups 中的字段分行；为 null 时所有点在同一行。",
    },
    {
      name: "groupOrder",
      description: "每个分组字段的行顺序；未列出的分组排在后面。",
    },
    {
      name: "label",
      description: "整图的可访问名称，也是隐藏表格的标题。",
    },
    {
      name: "brush",
      description: "受控的刷选区间，按指标值计算。",
    },
    {
      name: "defaultBrush",
      description: "非受控时的初始刷选区间。",
    },
    {
      name: "onBrushChange",
      description: "刷选变化时回调，同时给出区间与选中的数据点。",
    },
    {
      name: "hiddenCategories",
      description: "受控的隐藏分类 key 列表。",
    },
    {
      name: "defaultHiddenCategories",
      description: "非受控时的初始隐藏分类。",
    },
    {
      name: "onHiddenCategoriesChange",
      description: "点击图例切换分类时回调。",
    },
    {
      name: "summarize",
      description: "自定义摘要文案。刷选时传入选中的数据点和 true，否则传入全部可见数据点和 false。",
    },
    {
      name: "height",
      description: "绘图区高度，像素。",
    },
    {
      name: "emptyLabel",
      description: "无数据时的占位文案。",
    },
    {
      name: "ref",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      description: "追加在根元素上的类名。",
    },
  ],
  a11y: [
    "图表是带可访问名称的 figure；绘图区可聚焦，方向键在读数点之间移动，Home/End 跳到首尾，Escape 清除刷选。",
    "Shift + 方向键扩展刷选区间；分类图例是带 aria-pressed 的按钮，隐藏状态不只靠颜色。",
    "摘要文本使用 aria-live 播报当前选择；每个圆点的可访问名称包含标签、分类与指标值。",
    "reduced motion 下圆点直接落位，不播放位移动画。",
  ],
} satisfies ItemDocs;
