import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签，同时是控件的可访问名称。",
    },
    {
      name: "value",
      description: "受控值。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      description: "拖动、甩动或按键改变数值时调用。",
    },
    {
      name: "onValueCommit",
      description: "刻度尺停稳后调用一次。",
    },
    {
      name: "min",
      description: "最小值。",
    },
    {
      name: "max",
      description: "最大值。",
    },
    {
      name: "step",
      description: "一个小刻度的值，刻度尺始终停在刻度上。",
      defaultNote: "1",
    },
    {
      name: "largeStep",
      description: "PageUp、PageDown 与 Shift 加方向键的步长，默认一个大刻度。",
    },
    {
      name: "majorEvery",
      description: "两个带标签的大刻度之间有几个小刻度。",
    },
    {
      name: "spacing",
      description: "小刻度之间的像素间距，越大越好控制。",
    },
    {
      name: "format",
      description: "格式化读数、刻度标签与读屏播报。",
    },
    {
      name: "unit",
      description: "读数后的单位，例如 cm，会一起被读屏播报。",
    },
    {
      name: "name",
      description: "随表单提交的字段名。",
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
    "整条刻度尺是一个 role=\"slider\"，带 aria-valuenow 与包含单位的 aria-valuetext。",
    "方向键走一个小刻度，Shift 加方向键、PageUp / PageDown 走一个大刻度，Home 与 End 到两端。",
    "甩动惯性只改变视觉落点，最终播报的是吸附后的刻度值。",
  ],
  en: {
    props: {
      label: "Visible label and the accessible name of the control.",
      value: "Controlled value.",
      defaultValue: "Initial value when uncontrolled.",
      onValueChange: "Called when the value changes by dragging, flicking or keyboard.",
      onValueCommit: "Called once after the ruler comes to rest.",
      min: "Minimum value.",
      max: "Maximum value.",
      step: "Value of one minor tick; the ruler always rests on a tick.",
      largeStep: "Step for PageUp, PageDown and Shift plus arrow keys; defaults to one major tick.",
      majorEvery: "Number of minor ticks between two labeled major ticks.",
      spacing: "Pixel spacing between minor ticks; larger values are easier to control.",
      format: "Formats the readout, the tick labels and the screen reader announcement.",
      unit: "Unit shown after the readout, for example cm; it is announced by screen readers too.",
      name: "Field name submitted with the form.",
      disabled: "Disables the whole control.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The whole ruler is a single role=\"slider\" with aria-valuenow and an aria-valuetext that includes the unit.",
      "Arrow keys move one minor tick, Shift plus arrow keys and PageUp / PageDown move one major tick, and Home and End go to either end.",
      "Flick inertia only changes the visual resting point; the announced value is the tick value after snapping.",
    ],
  },
} satisfies ItemDocs;
