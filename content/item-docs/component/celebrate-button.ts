import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "按钮初始标签。",
    },
    {
      name: "onAction",
      description: "按下时执行；返回 Promise 时显示处理中。",
    },
    {
      name: "status",
      description: "受控状态。",
    },
    {
      name: "onStatusChange",
      description: "状态变化回调。",
    },
    {
      name: "successLabel",
      description: "成功后的标签。",
    },
    {
      name: "pendingLabel",
      description: "处理中标签。",
    },
    {
      name: "errorLabel",
      description: "失败标签。",
    },
    {
      name: "resetAfter",
      description: "成功后自动复位的毫秒数。",
    },
    {
      name: "cooldown",
      description: "两次彩纸爆发之间的最短间隔。",
    },
    {
      name: "colors",
      description: "彩纸颜色集合。",
    },
    {
      name: "particles",
      description: "每次爆发的粒子数量。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "按钮保留原生语义，处理中通过 aria-busy 标记并阻止重复提交。",
    "状态变化通过礼貌播报表达；彩纸是装饰且对读屏器隐藏。",
    "reduced motion 下不播放彩纸与逐字形变，只更新标签与图标。",
  ],
} satisfies ItemDocs;
