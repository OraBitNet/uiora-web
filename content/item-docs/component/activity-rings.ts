import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "metrics",
      description: "同心环对应的目标，按顺序由外向内排列。",
    },
    {
      name: "days",
      description: "一周的数值集合，每个值按 metric id 提供。",
    },
    {
      name: "day",
      description: "受控的当前日期 id。",
    },
    {
      name: "defaultDay",
      description: "非受控初始日期 id。",
    },
    {
      name: "onDayChange",
      description: "日期切换回调。",
    },
    {
      name: "focused",
      description: "受控的高亮指标 id。",
    },
    {
      name: "defaultFocused",
      description: "非受控初始高亮指标 id。",
    },
    {
      name: "onFocusedChange",
      description: "高亮指标变化回调。",
    },
    {
      name: "onRingClose",
      description: "某指标首次越过目标值时触发。",
    },
    {
      name: "label",
      description: "图表可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "图表有可读名称；每个环都提供指标名、当前值、目标与百分比的可访问文本。",
    "周选择器可用左右方向键与 Home/End 切换；悬停或聚焦某个指标会突出它而不隐藏其他信息。",
    "reduced motion 下直接显示最终数值与圆环，不做扫过动画。",
  ],
} satisfies ItemDocs;
