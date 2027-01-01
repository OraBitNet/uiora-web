import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "已完成量，按 max 折算为百分比；越界自动钳制在 0 到 max 之间。",
    },
    {
      name: "max",
      description: "总量；非正数按 100 处理，确保进度比例始终可计算。",
    },
    {
      name: "label",
      description: "进度条上方的标签，同时作为可访问名称；不传时读屏器读到「Progress」。",
    },
    {
      name: "showValue",
      description: "在右侧显示百分比计数，完成时并列出现勾选图标，计数宽度预留以免跳动。",
    },
    {
      name: "…div props",
      description: "其余属性透传到根元素，可用于挂 aria-label、id 或样式类。",
      type: "React.HTMLAttributes<HTMLDivElement>",
    },
  ],
  a11y: [
    "进度条以 role=\"progressbar\" 暴露 aria-valuemin、aria-valuemax 与 aria-valuenow，并用 aria-valuetext 给出百分比；label 同时是可访问名称。",
    "右侧的计数与完成勾选是纯视觉补充，读屏器不会重复播报；进出场副本一律 aria-hidden。",
    "完成态只在值越过 max 时切换一次，避免反复打断；reduced motion 下填充与勾选不做过渡。",
    "填充与完成色取自语义 token，在深色与高对比模式下保持可辨，不依赖透明度传达状态。",
  ],
  en: {
    props: {
      value: "Completed amount, converted to a percentage of max; out-of-range values are clamped between 0 and max.",
      max: "Total amount; non-positive values are treated as 100 so the progress ratio is always computable.",
      label: "Label above the progress bar, also used as the accessible name; when omitted, screen readers read “Progress”.",
      showValue: "Shows a percentage counter on the right, with a check icon alongside when complete; the counter width is reserved to prevent jitter.",
      "…div props": "Other props are forwarded to the root element, useful for attaching aria-label, id or style classes.",
    },
    a11y: [
      "The progress bar exposes role=\"progressbar\" with aria-valuemin, aria-valuemax and aria-valuenow, and provides the percentage via aria-valuetext; label also serves as the accessible name.",
      "The counter and completion check on the right are purely visual supplements that screen readers do not announce again; any enter/exit copies are always aria-hidden.",
      "The complete state switches only once when the value crosses max, avoiding repeated interruptions; under reduced motion, the fill and check have no transition.",
      "Fill and completion colors come from semantic tokens, staying legible in dark and high-contrast modes and not relying on opacity to convey state.",
    ],
  },
} satisfies ItemDocs;
