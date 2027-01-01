import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "刻度上方的可见标签，并作为分组与两个滑钮的名称。",
    },
    {
      name: "value",
      description: "受控区间，与 onValueChange 配对使用。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始区间，默认取中间一半。",
    },
    {
      name: "onValueChange",
      description: "拖动、按键或选择预设时调用。",
    },
    {
      name: "onValueCommit",
      description: "松手、按键或选择预设后调用一次。",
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
      description: "吸附步长；预设值可以不在步长上，会被精确采用。",
      defaultNote: "1",
    },
    {
      name: "largeStep",
      description: "PageUp、PageDown 与 Shift 加方向键的步长。",
    },
    {
      name: "minStepsBetweenThumbs",
      description: "两个滑钮之间至少间隔多少个步长。",
    },
    {
      name: "presets",
      description: "带磁吸卡点的参考值，刻度上显示为停止点，下方显示为可点击的标签。",
    },
    {
      name: "magnet",
      description: "预设的吸附半径，单位为像素；设为 0 关闭吸附。",
    },
    {
      name: "format",
      description: "格式化气泡、预设名称与读屏播报。",
    },
    {
      name: "thumbLabels",
      description: "两个滑钮的可访问名称。",
    },
    {
      name: "accent",
      description: "区间内刻度与吸附中的停止点的颜色。",
    },
    {
      name: "name",
      description: "随表单提交的字段名，最小值在前。",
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
    {
      name: "style",
      description: "根节点的内联样式。",
    },
  ],
  a11y: [
    "两个滑钮都是 role=\"slider\"，各有名称、aria-valuemin / aria-valuemax 与格式化的 aria-valuetext。",
    "预设标签是真正的 button，名称包含参考值与格式化数值，键盘可以直接选中。",
    "刻度与气泡是视觉层；聚焦滑钮时镜头同样放大，键盘与指针得到一致的读数。",
    "两个滑钮不会交叉，预设吸附也不会把滑钮拉过另一个滑钮。",
    "方向键按步长精确移动，不会被预设磁吸拉回；吸附到预设时标签轻微脉冲，触屏设备给出一次短振动。",
  ],
  en: {
    props: {
      label: "Visible label above the scale, also used as the name of the group and of both thumbs.",
      value: "Controlled range, used together with onValueChange.",
      defaultValue: "Initial range when uncontrolled; defaults to the middle half.",
      onValueChange: "Called when dragging, pressing keys or selecting a preset.",
      onValueCommit: "Called once after release, a key press or a preset selection.",
      min: "Minimum value.",
      max: "Maximum value.",
      step: "Snap step; preset values may sit off the step and are adopted exactly.",
      largeStep: "Step for PageUp, PageDown and Shift plus arrow keys.",
      minStepsBetweenThumbs: "Minimum number of steps between the two thumbs.",
      presets: "Reference values with magnetic detents, shown as stop points on the scale and as clickable labels below.",
      magnet: "Magnet radius of the presets in pixels; set to 0 to turn snapping off.",
      format: "Formats the bubble, the preset names and the screen reader announcement.",
      thumbLabels: "Accessible names for the two thumbs.",
      accent: "Color of the ticks inside the range and of the detent currently being snapped to.",
      name: "Field name submitted with the form; the minimum value comes first.",
      disabled: "Disables the whole control.",
      className: "Class name appended to the root node.",
      style: "Inline styles for the root node.",
    },
    a11y: [
      "Both thumbs are role=\"slider\", each with a name, aria-valuemin / aria-valuemax and a formatted aria-valuetext.",
      "Preset labels are real buttons whose names include the reference value and the formatted number, so the keyboard can select them directly.",
      "Ticks and bubbles are visual layers; focusing a thumb magnifies the lens the same way, so keyboard and pointer get the same readout.",
      "The two thumbs cannot cross, and snapping to a preset never pulls a thumb past the other one.",
      "Arrow keys move exactly by the step and are not pulled back by preset magnetism; snapping to a preset gives the label a light pulse and a short vibration on touch devices.",
    ],
  },
} satisfies ItemDocs;
