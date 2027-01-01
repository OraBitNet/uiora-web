import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "触发元素，例如提及按钮或链接；必须可聚焦并接受 ref。",
    },
    {
      name: "content",
      description: "预览内容；HoverCardProfile 面向人物，其他只读内容同样可用。",
    },
    {
      name: "side / align",
      description: "预览卡相对触发器的方向与对齐。",
      type: "\"top\" | \"bottom\" | \"left\" | \"right\" / \"start\" | \"center\" | \"end\"",
      defaultNote: "\"bottom\" / \"start\"",
    },
    {
      name: "openDelay / closeDelay",
      description: "首次悬停的延迟与离开后的宽限，便于指针移入卡片。",
      type: "number",
      defaultNote: "500 / 140",
    },
    {
      name: "HoverCardProfile",
      description: "人物预览：{ name, role, avatar?, bio, stats?, meta }，stats 为 { label, value } 列表。",
      type: "组件",
    },
  ],
  a11y: [
    "触发元素必须可聚焦；悬停或键盘焦点打开预览，Escape 关闭，指针可移入卡片而不被关闭。",
    "触屏上轻点切换；同一时刻只有一张卡片打开，卡片内容保持只读，可操作内容应留在触发元素上。",
    "预览由 aria-describedby 关联到触发器，reduced motion 下只淡入淡出、不做缩放与位移。",
  ],
  en: {
    props: {
      children: "The trigger element, such as a mention button or link; it must be focusable and accept a ref.",
      content: "The preview content; HoverCardProfile targets people, but other read-only content works as well.",
      "side / align": "Direction and alignment of the preview card relative to the trigger.",
      "openDelay / closeDelay": "Delay for the first hover and the grace period after leaving, so the pointer can move into the card.",
      HoverCardProfile: "Person preview: { name, role, avatar?, bio, stats?, meta }, where stats is a list of { label, value }.",
    },
    a11y: [
      "The trigger element must be focusable; hovering or keyboard focus opens the preview, Escape closes it, and the pointer can move into the card without closing it.",
      "On touch screens a tap toggles it; only one card is open at a time, the card content stays read-only, and actionable content should remain on the trigger element.",
      "The preview is linked to the trigger via aria-describedby; under reduced motion it only fades in and out, with no scaling or translation.",
    ],
  },
} satisfies ItemDocs;
