import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "venue",
      description: "场馆或服务名称。",
    },
    {
      name: "venueDetail",
      description: "场馆的第二行说明。",
    },
    {
      name: "startDate",
      description: "日期条的起始日期，格式为 YYYY-MM-DD。",
    },
    {
      name: "days",
      description: "日期条覆盖的天数。",
    },
    {
      name: "times",
      description: "可选时间列表。",
    },
    {
      name: "isAvailable",
      description: "判断某个日期、时间与人数是否可订。",
    },
    {
      name: "preferredTime",
      description: "优先展示的时间。",
    },
    {
      name: "minPartySize",
      description: "最小人数。",
    },
    {
      name: "maxPartySize",
      description: "最大人数。",
    },
    {
      name: "defaultPartySize",
      description: "初始人数。",
    },
    {
      name: "defaultSelectedIndex",
      description: "打开日期步时默认选中的日期索引。",
    },
    {
      name: "onConfirm",
      description: "确认预订时回调。",
    },
    {
      name: "onStepChange",
      description: "步骤变化回调。",
    },
    {
      name: "hourCycle",
      description: "时间显示采用 12 或 24 小时制。",
    },
    {
      name: "locale",
      description: "月份、星期与日期标签使用的区域设置。",
    },
    {
      name: "label",
      description: "控件的可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "胶囊是带名称的分组；日期条与时间网格支持方向键移动，Enter 前进，Escape 后退一步。",
    "人数使用可读的增减按钮并播报当前人数；确认后通过礼貌播报读出日期、时间与人数。",
    "reduced motion 下不播放形状弹簧与内容滑动，直接切换步骤。",
  ],
} satisfies ItemDocs;
