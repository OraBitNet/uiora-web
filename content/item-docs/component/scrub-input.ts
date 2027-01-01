import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，文本或 16px 图标，同时是拖动手柄；图标标签需要 aria-label。",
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
      description: "每次变化都调用，包含拖动过程中的每一步。",
    },
    {
      name: "onValueCommit",
      description: "变化落定时调用一次：拖动结束、回车或失焦提交、按键步进。",
    },
    {
      name: "min",
      description: "下界。",
    },
    {
      name: "max",
      description: "上界。",
    },
    {
      name: "step",
      description: "方向键与拖动的单步距离。",
    },
    {
      name: "fineStep",
      description: "按住 Alt 时的步长。",
      defaultNote: "step / 10",
    },
    {
      name: "coarseStep",
      description: "按住 Shift 时的步长，并对齐到粗调网格。",
      defaultNote: "step * 10",
    },
    {
      name: "precision",
      description: "保留的小数位，默认取 step 或 fineStep 的精度。",
    },
    {
      name: "pixelsPerStep",
      description: "拖动多少像素算一步。",
    },
    {
      name: "wrap",
      description: "到上界后回到下界，适合旋转角度；需要同时设置上下界。",
    },
    {
      name: "unit",
      description: "数字后的单位；配合多个 units 时变成可点击切换的按钮。",
    },
    {
      name: "defaultUnit",
      description: "非受控时的初始单位，默认取 unit 或 units 的第一项。",
    },
    {
      name: "units",
      description: "输入值允许携带的单位，例如 px、%；默认只有当前单位。",
    },
    {
      name: "onUnitChange",
      description: "输入单位或点击单位按钮切换时调用。",
    },
    {
      name: "resetValue",
      description: "双击标签回到这个值。",
    },
    {
      name: "track",
      description: "用一条安静的填充显示当前值在区间中的位置。",
      defaultNote: "设置上下界时开启",
    },
    {
      name: "size",
      description: "字段高度。",
    },
    {
      name: "pointerLock",
      description: "浏览器允许时在拖动期间锁定指针。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "...props",
      description: "其余属性透传给输入框，value、type、size、min、max、step 等除外。",
    },
  ],
  a11y: [
    "标签是输入框的真实 label，点击后聚焦并全选数值；图标标签必须提供 aria-label。",
    "输入框是 role=\"spinbutton\"，暴露 aria-valuenow、有限的上下界，以及把百分比与角度读成文字的 aria-valuetext。",
    "无法解析的输入设置 aria-invalid 并保留上一个值；单位切换按钮名称为「单位：<unit>，切换单位」。",
    "方向键步进、Enter 提交、Escape 撤销当前输入；按 Shift 与 Alt 分别切换粗调与细调。",
  ],
  en: {
    props: {
      label: "Required. Text or a 16px icon, which also acts as the drag handle; an icon label needs an aria-label.",
      value: "Controlled value.",
      defaultValue: "Initial value when uncontrolled.",
      onValueChange: "Called on every change, including each step during a drag.",
      onValueCommit: "Called once when a change settles: end of a drag, Enter or blur commit, or a key stepper.",
      min: "Lower bound.",
      max: "Upper bound.",
      step: "Single-step distance for arrow keys and dragging.",
      fineStep: "Step size while holding Alt.",
      coarseStep: "Step size while holding Shift, aligned to the coarse grid.",
      precision: "Number of decimals to keep; defaults to the precision of step or fineStep.",
      pixelsPerStep: "Number of pixels per step while dragging.",
      wrap: "Return to the lower bound after reaching the upper bound, suited for rotation angles; requires both bounds to be set.",
      unit: "Unit shown after the number; becomes a clickable toggle button when used with multiple units.",
      defaultUnit: "Initial unit when uncontrolled; defaults to unit or the first item of units.",
      units: "Units the entered value may carry, such as px, %; defaults to only the current unit.",
      onUnitChange: "Called when the unit changes by typing or clicking the unit button.",
      resetValue: "Double-click the label to return to this value.",
      track: "Show the current value's position in the range with a quiet fill.",
      size: "Field height.",
      pointerLock: "Locks the pointer during a drag when the browser allows it.",
      className: "Class name appended to the root node.",
      "...props": "Remaining props are forwarded to the input, except value, type, size, min, max, step, and the like.",
    },
    a11y: [
      "The label is the input's real label; clicking it focuses and selects the value; icon labels must provide an aria-label.",
      "The input is role=\"spinbutton\", exposing aria-valuenow, finite bounds, and an aria-valuetext that reads percentages and angles as text.",
      "Unparseable input sets aria-invalid and keeps the previous value; the unit toggle button is named “Unit: <unit>, change unit”.",
      "Arrow keys step, Enter commits, Escape reverts the current input; Shift and Alt switch to coarse and fine adjustments respectively.",
    ],
  },
} satisfies ItemDocs;
