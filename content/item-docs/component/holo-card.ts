import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "front",
      description: "卡片正面；铺满整张卡片并被裁切为圆角。",
    },
    {
      name: "back",
      description: "卡片背面；不传时只保留倾斜效果，不可翻面。",
    },
    {
      name: "flipped",
      description: "受控的翻面状态。",
    },
    {
      name: "defaultFlipped",
      description: "非受控初始翻面状态。",
    },
    {
      name: "onFlippedChange",
      description: "翻面时回调。",
    },
    {
      name: "maxTilt",
      description: "最大倾斜角度。",
    },
    {
      name: "intensity",
      description: "箔层、闪粉与眩光强度，0 到 1。",
    },
    {
      name: "gyroscope",
      description: "触摸设备是否跟随陀螺仪；iOS 首次点击时请求权限。",
    },
    {
      name: "label",
      description: "可访问名称；省略时使用卡片文字。",
    },
    {
      name: "className",
      description: "根节点附加 class；可在这里设置宽度。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "有背面时卡片是 role=button，带 aria-roledescription=flip card 与 aria-pressed；Enter 或 Space 翻面。",
    "隐藏的一面使用 aria-hidden，读屏器只读取当前面；箔层、闪粉与眩光全部装饰。",
    "reduced motion 下去掉倾斜与旋转，改为两面交叉淡入；prefers-reduced-transparency 会移除箔层与闪粉。",
  ],
} satisfies ItemDocs;
