import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签，同时作为滑钮的可访问名称。",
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
      description: "拖动或按键改变数值时调用。",
    },
    {
      name: "onValueCommit",
      description: "松手或按键后调用一次。",
    },
    {
      name: "min",
      description: "最小值。越界时轨道会被拉长，松手回弹。",
    },
    {
      name: "max",
      description: "最大值。",
    },
    {
      name: "step",
      description: "步长。",
      defaultNote: "1",
    },
    {
      name: "largeStep",
      description: "PageUp、PageDown 与 Shift 加方向键的步长。",
    },
    {
      name: "marks",
      description: "卡点：拖过时会吸附并短暂停留，带 label 的卡点打印在下方。",
    },
    {
      name: "format",
      description: "格式化读数、气泡与读屏播报。",
    },
    {
      name: "showValue",
      description: "在标签右侧显示数值。",
    },
    {
      name: "startIcon",
      description: "左端图标，被拉过左端时会随轨道一起外移。",
    },
    {
      name: "endIcon",
      description: "右端图标。",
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
    "单个 role=\"slider\" 承载语义与键盘操作，标签通过 aria-labelledby 关联。",
    "方向键、Shift 加方向键、PageUp / PageDown、Home 与 End 与原生 range 一致。",
    "越界拉伸与回弹只影响视觉，数值始终被限制在 min 与 max 之间。",
  ],
  en: {
    props: {
      label: "Visible label, also used as the accessible name of the thumb.",
      value: "Controlled value.",
      defaultValue: "Initial value when uncontrolled.",
      onValueChange: "Called when the value changes by dragging or keyboard.",
      onValueCommit: "Called once after release or a key press.",
      min: "Minimum value. Dragging past it stretches the track, which springs back on release.",
      max: "Maximum value.",
      step: "Step.",
      largeStep: "Step for PageUp, PageDown and Shift plus arrow keys.",
      marks: "Detents: the thumb snaps to them and rests briefly when dragged past; detents with a label are printed below.",
      format: "Formats the readout, the bubble and the screen reader announcement.",
      showValue: "Shows the value to the right of the label.",
      startIcon: "Left icon; it moves outward with the track when dragged past the left end.",
      endIcon: "Right icon.",
      name: "Field name submitted with the form.",
      disabled: "Disables the whole control.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "A single role=\"slider\" carries the semantics and keyboard handling, and the label is linked through aria-labelledby.",
      "Arrow keys, Shift plus arrow keys, PageUp / PageDown, Home and End behave like the native range input.",
      "Stretching past the ends and springing back are visual only; the value always stays clamped between min and max.",
    ],
  },
} satisfies ItemDocs;
