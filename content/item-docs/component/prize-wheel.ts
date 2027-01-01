import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "segments",
      description: "顺时针的 2 至 12 个奖项。label 为短名称，detail 与 code 用于奖励卡，weight 控制相对概率，featured 标记重点奖项。",
    },
    {
      name: "title",
      description: "抽奖前的标题。",
    },
    {
      name: "description",
      description: "介绍文字，传空字符串可隐藏。",
    },
    {
      name: "labels",
      description: "覆盖转动、重试、复制、概率和手势提示文案。",
    },
    {
      name: "pickWinner",
      description: "开始转动时指定中奖下标。接入真实活动时传入服务端已确定的结果。",
    },
    {
      name: "onResult",
      description: "停稳后回调中奖项及其下标，每次转动触发一次。",
    },
    {
      name: "once",
      description: "首次中奖后锁定转盘。",
    },
    {
      name: "sizing",
      description: "等分扇区或按权重分配扇区角度。",
    },
    {
      name: "showOdds",
      description: "展示各奖项的概率。",
    },
    {
      name: "speed",
      description: "待机旋转速度倍率，0 表示静止。",
    },
    {
      name: "paused",
      description: "暂停待机旋转，用户仍可主动抽奖。",
    },
    {
      name: "accent",
      description: "指针、蓄力环及选中扇区的强调色。",
    },
    {
      name: "label",
      description: "转盘区域的可访问名称。",
    },
    {
      name: "className",
      description: "根元素附加样式类。",
    },
    {
      name: "style",
      description: "根元素内联样式。",
    },
  ],
  a11y: [
    "中心按钮可用键盘蓄力或直接激活，转动期间用 aria-disabled 保留焦点。",
    "转盘图形的名称列出每个奖项的概率，中奖结果和复制反馈由状态区域播报。",
  ],
} satisfies ItemDocs;
