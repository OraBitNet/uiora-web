import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签，并作为两个滑钮名称的前缀。",
    },
    {
      name: "data",
      description: "参与统计的原始数据，例如所有房源的价格。",
    },
    {
      name: "value",
      description: "受控区间，与 onValueChange 配对使用。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始区间。",
    },
    {
      name: "onValueChange",
      description: "拖动或按键改变区间时调用。",
    },
    {
      name: "onValueCommit",
      description: "松手或按键后调用一次。",
    },
    {
      name: "min",
      description: "区间下限，默认取数据中的最小值。",
    },
    {
      name: "max",
      description: "区间上限，默认取数据中的最大值。",
    },
    {
      name: "step",
      description: "步长。",
      defaultNote: "1",
    },
    {
      name: "bins",
      description: "直方图的柱子数量。",
    },
    {
      name: "snapToBins",
      description: "松手时吸附到最近的柱体边缘，区间不会切在柱子中间。",
    },
    {
      name: "minStepsBetweenThumbs",
      description: "两个滑钮之间至少间隔多少个步长。",
    },
    {
      name: "format",
      description: "格式化读数与读屏播报。",
    },
    {
      name: "thumbLabels",
      description: "两个滑钮的可访问名称。",
    },
    {
      name: "name",
      description: "随表单提交的字段名，每个滑钮一个隐藏 input。",
    },
    {
      name: "disabled",
      description: "禁用整个控件。",
      defaultNote: "false",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "两个滑钮都是 role=\"slider\"，aria-valuemin / aria-valuemax 会停在另一个滑钮上。",
    "直方图柱子与命中区域对读屏器隐藏，读数由滑钮的 aria-valuetext 提供。",
    "方向键按步长移动，Home 与 End 移到各自允许的边界。",
  ],
  en: {
    props: {
      label: "Visible label, also used as a prefix for the names of both thumbs.",
      data: "Raw data used for the statistics, such as the prices of all listings.",
      value: "Controlled range, used together with onValueChange.",
      defaultValue: "Initial range when uncontrolled.",
      onValueChange: "Called when the range changes by dragging or keyboard.",
      onValueCommit: "Called once after release or a key press.",
      min: "Lower bound of the range; defaults to the smallest value in the data.",
      max: "Upper bound of the range; defaults to the largest value in the data.",
      step: "Step.",
      bins: "Number of histogram bars.",
      snapToBins: "Snaps to the nearest bar edge on release so the range never cuts through the middle of a bar.",
      minStepsBetweenThumbs: "Minimum number of steps between the two thumbs.",
      format: "Formats the readout and the screen reader announcement.",
      thumbLabels: "Accessible names for the two thumbs.",
      name: "Field name used when submitting with a form; one hidden input per thumb.",
      disabled: "Disables the whole control.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "Both thumbs are role=\"slider\", and aria-valuemin / aria-valuemax stop at the other thumb.",
      "The histogram bars and hit areas are hidden from screen readers; the value comes from the aria-valuetext of the thumb.",
      "Arrow keys move by one step, and Home and End go to the boundary each thumb is allowed to reach.",
    ],
  },
} satisfies ItemDocs;
