import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签，同时作为滑钮与区间的可访问名称。",
    },
    {
      name: "value",
      description: "受控值。传数组即为双滑钮区间，与 onValueChange 配对使用。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始值。",
    },
    {
      name: "onValueChange",
      description: "拖动或按键改变数值时调用，每一步都会触发。",
    },
    {
      name: "onValueCommit",
      description: "松手或按键结束后调用一次，适合放置请求等重活。",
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
      description: "步长。小数步长会自动保留对应位数。",
      defaultNote: "1",
    },
    {
      name: "largeStep",
      description: "PageUp、PageDown 与 Shift 加方向键的步长，默认是十分之一量程。",
    },
    {
      name: "marks",
      description: "轨道上的刻度；带 label 的刻度同时打印在下方，点击可跳到该值。",
    },
    {
      name: "minStepsBetweenThumbs",
      description: "双滑钮之间至少间隔多少个步长。",
    },
    {
      name: "format",
      description: "格式化读数、气泡与读屏播报的数值。",
    },
    {
      name: "showValue",
      description: "在标签右侧显示数值；拖动与聚焦时气泡仍会出现。",
    },
    {
      name: "thumbLabels",
      description: "区间两个滑钮的可访问名称，默认由 label 派生。",
    },
    {
      name: "start",
      description: "轨道左侧的内容，例如音量图标或静音按钮。",
    },
    {
      name: "end",
      description: "轨道右侧的内容。",
    },
    {
      name: "name",
      description: "随表单提交时使用的字段名，每个滑钮一个隐藏 input。",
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
    "每个滑钮是 role=\"slider\"，带 aria-valuemin / aria-valuemax / aria-valuenow 与格式化的 aria-valuetext。",
    "方向键按步长移动，Shift 加方向键与 PageUp / PageDown 走大步长，Home 与 End 跳到两端。",
    "拖动时浮出的数值气泡与刻度只是视觉层，读屏器从滑钮本身获取数值。",
    "区间模式下两个滑钮各自有可访问名称，且不会互相穿过。",
  ],
  en: {
    props: {
      label: "Visible label, also used as the accessible name of the thumb and range.",
      value: "Controlled value. Pass an array for a two-thumb range; use together with onValueChange.",
      defaultValue: "Initial value when uncontrolled.",
      onValueChange: "Called whenever the value changes by dragging or keyboard; fires on every step.",
      onValueCommit: "Called once after release or when key presses end; suitable for heavy work such as requests.",
      min: "Minimum value.",
      max: "Maximum value.",
      step: "Step. Fractional steps keep the matching number of decimals.",
      largeStep: "Step for PageUp, PageDown and Shift plus arrow keys; defaults to one tenth of the range.",
      marks: "Tick marks on the track; marks with a label are also printed below and can be clicked to jump to that value.",
      minStepsBetweenThumbs: "Minimum number of steps between the two thumbs.",
      format: "Formats the value in the readout, the bubble and the screen reader announcement.",
      showValue: "Shows the value to the right of the label; the bubble still appears while dragging and focusing.",
      thumbLabels: "Accessible names for the two thumbs of a range; derived from label by default.",
      start: "Content on the left side of the track, such as a volume icon or mute button.",
      end: "Content on the right side of the track.",
      name: "Field name used when submitting with a form; one hidden input per thumb.",
      disabled: "Disables the whole control.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "Each thumb is a role=\"slider\" with aria-valuemin / aria-valuemax / aria-valuenow and a formatted aria-valuetext.",
      "Arrow keys move by one step, Shift plus arrow keys and PageUp / PageDown use the large step, and Home and End jump to either end.",
      "The value bubble and tick marks that appear while dragging are purely visual; screen readers read the value from the thumb itself.",
      "In range mode each thumb has its own accessible name, and the thumbs cannot cross each other.",
    ],
  },
} satisfies ItemDocs;
