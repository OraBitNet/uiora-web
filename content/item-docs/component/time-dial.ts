import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "cities",
      description: "2–5 个办公室。offset 是相对 UTC 的分钟数，建议按 15 分钟取整；code 显示在表盘上。",
    },
    {
      name: "value",
      description: "受控时间，表示参考日 UTC 午夜起的分钟数。允许超出 0–1439 以跨到相邻日期。",
    },
    {
      name: "defaultValue",
      description: "非受控模式的初始时间。",
    },
    {
      name: "onValueChange",
      description: "拖拽释放或键盘步进后触发，返回已经吸附到 15 分钟的目标值。拖拽过程中不持续触发。",
    },
    {
      name: "homeId",
      description: "受控的主城市 ID；中央读数、星期和表盘位置都以它为准。",
    },
    {
      name: "defaultHomeId",
      description: "非受控模式的初始主城市，默认使用 cities 的第一项。",
    },
    {
      name: "onHomeChange",
      description: "点击城市行后触发，返回值是新的主城市 ID。",
    },
    {
      name: "min",
      description: "可选时间的下限，单位为 UTC 分钟。拖过边界会拉伸并回弹。",
    },
    {
      name: "max",
      description: "可选时间的上限，单位为 UTC 分钟。",
    },
    {
      name: "weekday",
      description: "参考日的 UTC 星期，周日为 0，用于中央读数和跨日说明。",
    },
    {
      name: "hourCycle",
      description: "读数的时制。12 显示 5:00 PM，24 显示 17:00。",
    },
    {
      name: "workingHours",
      description: "当地时间的工作时段，从午夜起的分钟数。色带、太阳/月亮和 at work 文案都由它派生。",
    },
    {
      name: "label",
      description: "表盘 slider 的可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "表盘是 focusable 的 role=\"slider\"，aria-valuenow 使用主城市的当日分钟，aria-valuetext 同时读出时刻、星期与城市。",
    "城市列表是带名称的 ul，每行是原生 button 并用 aria-pressed 标记主城市；太阳/月亮和表盘标点都只是视觉副本。",
    "释放拖拽、键盘步进和切换主城市后，礼貌 live region 会播报其余城市的当地时间与跨日信息。",
    "焦点沿用 foundation 的 focus-visible；减少动效时取消惯性、滑动高亮和数字滚动，只保留内容更新。",
  ],
} satisfies ItemDocs;
