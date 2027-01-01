import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "当前读数，位于 min 与 max 之间。",
    },
    {
      name: "min",
      description: "刻度下限。",
    },
    {
      name: "max",
      description: "刻度上限。",
    },
    {
      name: "label",
      description: "可访问名称，同时显示在表盘中心。",
    },
    {
      name: "detail",
      description: "表盘下方的次要说明，例如目标值。",
    },
    {
      name: "tone",
      description: "未命中任何阈值区间时使用的颜色。",
    },
    {
      name: "thresholds",
      description: "阈值区间 { from, tone, label }；按 from 排序后绘制在轨道上并用于匹配读数。",
    },
    {
      name: "className",
      description: "追加在根 figure 上的类名。",
      type: "string",
    },
  ],
  a11y: [
    "figure 以 label 命名，内圈是 role=\"meter\"，带 aria-valuemin、aria-valuemax、aria-valuenow 与含百分比的 aria-valuetext。",
    "meter 不可聚焦、更新时不会主动播报；需要追踪变化时应在外部补充 aria-live 文本。",
    "阈值区间名同时出现在 figcaption 与隐藏段落，颜色分层不是唯一线索。",
    "reduced motion 下指针描边从零到读数直接跳到最终位置。",
  ],
  en: {
    props: {
      value: "Current reading, between min and max.",
      min: "Lower bound of the scale.",
      max: "Upper bound of the scale.",
      label: "Accessible name, also shown in the center of the dial.",
      detail: "Secondary note below the dial, such as the target value.",
      tone: "Color used when no threshold band matches the reading.",
      thresholds: "Threshold bands { from, tone, label }; sorted by from, drawn on the track, and used to match the reading.",
      className: "Class name appended to the root figure.",
    },
    a11y: [
      "The figure is named by label; the inner ring is role=\"meter\" with aria-valuemin, aria-valuemax, aria-valuenow, and an aria-valuetext that includes the percentage.",
      "The meter is not focusable and does not announce updates on its own; add an external aria-live text when changes need tracking.",
      "Threshold band names appear in both the figcaption and a hidden paragraph, so color steps are not the only cue.",
      "Under reduced motion, the needle stroke jumps straight from zero to the final reading.",
    ],
  },
} satisfies ItemDocs;
