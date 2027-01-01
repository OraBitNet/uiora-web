import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "mode",
      description: "选择器模式。",
    },
    {
      name: "value",
      description: "受控的当前值。",
    },
    {
      name: "defaultValue",
      description: "非受控初始值。",
    },
    {
      name: "onChange",
      description: "值变化回调。",
    },
    {
      name: "today",
      description: "今天的高亮基准。",
    },
    {
      name: "minDate",
      description: "可选最早日期。",
    },
    {
      name: "maxDate",
      description: "可选最晚日期。",
    },
    {
      name: "minuteStep",
      description: "分钟滚轮的步长。",
    },
    {
      name: "hourCycle",
      description: "小时制。",
    },
    {
      name: "locale",
      description: "日期与时间格式化区域。",
    },
    {
      name: "presets",
      description: "快捷预设；false 隐藏整行。",
    },
    {
      name: "title",
      description: "面板标题。",
    },
    {
      name: "onConfirm",
      description: "确认按钮回调。",
    },
    {
      name: "labels",
      description: "各滚轮与按钮的文案覆盖。",
    },
    {
      name: "intro",
      description: "首次进入时播放滚轮示范。",
    },
    {
      name: "speed",
      description: "滚动与动画速度倍率。",
    },
    {
      name: "paused",
      description: "暂停动画。",
    },
    {
      name: "accent",
      description: "强调色。",
    },
    {
      name: "label",
      description: "选择器可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "选择器是带名称的分组；每个滚轮是 role=spinbutton，拥有独立名称（日、月、年、时、分、上午/下午）与 aria-valuetext。",
    "方向键增减一步，PageUp/PageDown 增减五步，Home/End 跳到首尾；滚轮停止后礼貌播报完整时刻。",
    "预设按钮与确认/取消都是真实按钮；reduced motion 下滚轮即时吸附，不做 3D 位移。",
  ],
} satisfies ItemDocs;
