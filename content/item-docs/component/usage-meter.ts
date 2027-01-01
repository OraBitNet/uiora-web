import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "被度量的对象，如「Workspace storage」，同时作为区域的可见标题。",
    },
    {
      name: "segments",
      description: "按顺序显示的用量段 { id, label, value }；id 变化才替换，值变化则平滑重排。最多四段最清晰。",
    },
    {
      name: "limit",
      description: "套餐上限，与 segments 使用同一单位。",
    },
    {
      name: "unit",
      description: "显示单位，如 GB。",
    },
    {
      name: "decimals",
      description: "小数位数。",
    },
    {
      name: "freeLabel",
      description: "剩余额度的名称。",
    },
    {
      name: "overLabel",
      description: "超出上限时的状态文案。",
    },
    {
      name: "warnAt",
      description: "达到上限的多少比例时切换为临近满额警示。",
    },
  ],
  a11y: [
    "整体是带 label 命名的 role=\"group\"；用量轨是 role=\"img\"，其 aria-label 汇总已用、上限与剩余。",
    "图例是可聚焦的按钮组，aria-pressed 表示锁定某一段，aria-label 给出「类别, 数值」；方向键在段间移动焦点。",
    "悬停、聚焦或点击某段时高亮该段并淡出其它段；数值滚动是视觉补充，另有 aria-live=\"polite\" 的隐藏摘要播报。",
    "临近上限与超限用徽标文案加语义色双重提示，不只依赖颜色；reduced motion 下取消填充与揭示动画。",
  ],
  en: {
    props: {
      label: "The measured subject, such as “Workspace storage”, also used as the section's visible title.",
      segments: "Usage segments { id, label, value } shown in order; a change in id replaces a segment, while a change in value reorders smoothly. Up to four segments is clearest.",
      limit: "Plan limit, using the same unit as segments.",
      unit: "Display unit, such as GB.",
      decimals: "Number of decimal places.",
      freeLabel: "Name for the remaining allowance.",
      overLabel: "Status text when over the limit.",
      warnAt: "The fraction of the limit at which the near-full warning switches on.",
    },
    a11y: [
      "The whole is a role=\"group\" named by label; the usage track is role=\"img\" whose aria-label summarizes used, limit and remaining.",
      "The legend is a focusable button group, aria-pressed indicates a locked segment, aria-label gives “category, value”, and arrow keys move focus between segments.",
      "Hovering, focusing or clicking a segment highlights it and fades the others; the value rolling is a visual supplement, with a hidden aria-live=\"polite\" summary announcing.",
      "Near-limit and over-limit states use badge text plus semantic color as dual cues, not relying on color alone; under reduced motion, the fill and reveal animations are removed.",
    ],
  },
} satisfies ItemDocs;
