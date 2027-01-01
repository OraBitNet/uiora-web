import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "扇区数据 { key, label, value, color? }；value 必须为正数，零与负数会被丢弃。",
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
      description: "格式化中心、图例与表格中的数值。",
    },
    {
      name: "totalLabel",
      description: "无激活扇区时中心的汇总名称。",
    },
    {
      name: "size",
      description: "圆环直径，像素。",
    },
    {
      name: "thickness",
      description: "圆环带宽，像素。",
    },
    {
      name: "groupBelow",
      description: "占比低于该值的分类并入「其他」扇区。",
    },
    {
      name: "maxSegments",
      description: "最多绘制的扇区数，包含「其他」。",
    },
    {
      name: "otherLabel",
      description: "汇总小占比的分类名称。",
    },
    {
      name: "activeKey",
      description: "受控的激活扇区 key。",
    },
    {
      name: "defaultActiveKey",
      description: "非受控时的初始激活扇区。",
    },
    {
      name: "onActiveChange",
      description: "激活扇区变化时回调。",
    },
    {
      name: "hiddenKeys",
      description: "受控的隐藏分类 key 列表。",
    },
    {
      name: "defaultHiddenKeys",
      description: "非受控时的初始隐藏分类。",
      defaultNote: "[]",
    },
    {
      name: "onHiddenKeysChange",
      description: "隐藏分类变化时回调。",
    },
    {
      name: "legendAction",
      description: "点击图例行时隐藏该扇区，或将其固定为激活状态。",
    },
    {
      name: "legend",
      description: "是否显示图例；关闭后圆环本身承担键盘浏览。",
    },
    {
      name: "emptyLabel",
      description: "没有可绘制扇区时的占位文案。",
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
    "无图例时圆环容器是 group（aria-roledescription 环形图），可聚焦并用方向键切换扇区；有图例时由图例按钮承担浏览。",
    "图例按钮用 aria-pressed 表达显示、隐藏或选中状态，采用 roving tabindex，方向键、Home 与 End、Escape 均可用。",
    "隐藏分类除降低透明度与删除线外，还通过 aria-pressed=false 与表格文字表达。",
    "隐藏表格列出类别与占比，扇区切换写入 aria-live；reduced motion 下扇区路径变形即时完成。",
  ],
  en: {
    props: {
      data: "Slice data { key, label, value, color? }; value must be positive, and zero or negative values are dropped.",
      label: "Accessible name for the whole chart, also used as the title of the hidden table.",
      unit: "Unit appended after values.",
      formatValue: "Formats the values in the center, legend and table.",
      totalLabel: "Summary label in the center when no slice is active.",
      size: "Ring diameter in pixels.",
      thickness: "Ring band width in pixels.",
      groupBelow: "Categories below this share are merged into an “Other” slice.",
      maxSegments: "Maximum number of slices drawn, including “Other”.",
      otherLabel: "Name for the merged small-share categories.",
      activeKey: "Controlled active slice key.",
      defaultActiveKey: "Initially active slice when uncontrolled.",
      onActiveChange: "Called when the active slice changes.",
      hiddenKeys: "Controlled list of hidden category keys.",
      defaultHiddenKeys: "Initially hidden categories when uncontrolled.",
      onHiddenKeysChange: "Called when hidden categories change.",
      legendAction: "Clicking a legend row hides that slice or pins it as active.",
      legend: "Whether to show the legend; when off the ring itself handles keyboard browsing.",
      emptyLabel: "Placeholder text when there are no drawable slices.",
      className: "Class name appended to the root figure.",
      ref: "Forwarded to the root figure element.",
    },
    a11y: [
      "Without a legend the ring container is a group (aria-roledescription “donut chart”) that is focusable and switched with arrow keys; with a legend the legend buttons handle browsing.",
      "Legend buttons express visible, hidden or selected state with aria-pressed, use a roving tabindex, and support arrow keys, Home and End, and Escape.",
      "Hidden categories are conveyed by aria-pressed=false and table text in addition to reduced opacity and strikethrough.",
      "A hidden table lists categories and shares, slice changes are written to aria-live, and under reduced motion the slice path morph completes instantly.",
    ],
  },
} satisfies ItemDocs;
