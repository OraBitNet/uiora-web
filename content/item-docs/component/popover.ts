import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "Popover / PopoverTrigger / PopoverClose",
      description: "根、触发器与关闭按钮；触发器不做按压缩放，避免打开时测量的位置漂移。",
      type: "Radix 原语",
    },
    {
      name: "align",
      description: "面板相对触发器的对齐方式。",
      type: "\"start\" | \"center\" | \"end\"",
      defaultNote: "\"start\"",
    },
    {
      name: "sideOffset",
      description: "面板与触发器之间的间距（px）。",
      type: "number",
      defaultNote: "6",
    },
    {
      name: "collisionPadding",
      description: "面板与视口边缘保持的距离（px）。",
      type: "number",
      defaultNote: "10",
    },
    {
      name: "...props",
      description: "其余属性透传给 Radix 内容节点，包括 className。",
    },
  ],
  a11y: [
    "根、触发器与内容来自 Radix Popover：打开时焦点移入内容，Escape 关闭，关闭后焦点回到触发器。",
    "触发器不做按压缩放，因为 Radix 在打开时测量其位置；面板按 data-state 播放进入与退出过渡。",
    "面板带边框与阴影而非仅靠颜色区分层级，reduced motion 下取消位移与缩放。",
  ],
  en: {
    props: {
      "Popover / PopoverTrigger / PopoverClose": "Root, trigger, and close button; the trigger has no press scale, avoiding position drift from measurement at open time.",
      align: "Alignment of the panel relative to the trigger.",
      sideOffset: "Gap between the panel and the trigger (px).",
      collisionPadding: "Distance kept between the panel and the viewport edges (px).",
      "...props": "Remaining props are forwarded to the Radix content node, including className.",
    },
    a11y: [
      "Root, trigger, and content come from Radix Popover: focus moves into the content on open, Escape closes, and focus returns to the trigger after closing.",
      "The trigger has no press scale because Radix measures its position at open time; the panel plays enter and exit transitions based on data-state.",
      "The panel uses a border and shadow rather than color alone to convey layering; under reduced motion the translate and scale are removed.",
    ],
  },
} satisfies ItemDocs;
