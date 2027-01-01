import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "people",
      description: "当前在这里的所有人 { id, name, src?, status?, detail? }，按展示顺序排列；增删、排序或状态变化都会驱动动画。",
    },
    {
      name: "max",
      description: "折叠进 +N 计数之前展示的头像数量。",
    },
    {
      name: "size",
      description: "头像直径：28 / 36 / 44px。重叠量、状态点与姓名标签随之缩放。",
    },
    {
      name: "align",
      description: "整组的锚定方向。end 时头像贴右边缘向左生长，适合页头右侧。",
    },
    {
      name: "selfId",
      description: "当前用户的 id，在姓名标签与名单中标记「你」。",
    },
    {
      name: "label",
      description: "整组按钮的可访问名称，人数会附加在后面。",
    },
    {
      name: "heading",
      description: "名单弹层的标题，与滚动的人数一起展示。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      description: "名单弹层的受控与非受控开关，形态与 Radix Popover 一致。",
      type: "boolean / boolean / (open: boolean) => void",
    },
    {
      name: "onPersonSelect",
      description: "让名单每一行成为按钮，选择后自动关闭，例如跟随对方光标。",
    },
    {
      name: "announce",
      description: "在礼貌的实时区域播报加入与离开。",
    },
    {
      name: "className / style",
      description: "根节点类名与内联样式；--presence-ring 可覆盖头像描边色。",
      type: "string / CSSProperties",
    },
  ],
  a11y: [
    "叠放头像本身是一个按钮，aria-label 包含人数与用途，并以 aria-haspopup 与 aria-expanded 暴露名单弹层；键盘可用 Enter、Space 打开。",
    "悬停或键盘聚焦时显示姓名与状态胶囊，不移动焦点；键盘访问时按 ArrowLeft 与 ArrowRight 在成员之间移动标签。",
    "弹层标题与总数可见，名单每行提供姓名与状态详情；设置 onPersonSelect 后每行成为按钮，选择后关闭并把焦点还给触发按钮。",
    "加入与离开通过 role=\"status\" 的礼貌区域播报，例如「Emma Collins joined」；名单增减与顺序变化的行高动画在 reduced motion 下即时完成。",
    "在线、空闲与正在输入同时用颜色和形状区分：空闲头像覆上一层与描边同色的薄纱，正在输入的状态点伸展为三点脉冲，不只依赖颜色传达。",
  ],
  en: {
    props: {
      people: "Everyone currently here, { id, name, src?, status?, detail? }, in display order; adding, removing, reordering or status changes all drive the animation.",
      max: "Number of avatars shown before collapsing into the +N count.",
      size: "Avatar diameter: 28 / 36 / 44px. Overlap, status dot and name label scale accordingly.",
      align: "Anchor direction of the group. With end the avatars hug the right edge and grow leftward, which suits a page header.",
      selfId: "id of the current user, marked as “you” in the name label and the list.",
      label: "Accessible name of the group button; the count is appended after it.",
      heading: "Title of the people popover, shown together with the live count.",
      "open / defaultOpen / onOpenChange": "Controlled and uncontrolled state of the people popover, with the same shape as a Radix Popover.",
      onPersonSelect: "Makes each row of the list a button that closes the popover on select, for example to follow someone's cursor.",
      announce: "Announces joins and leaves in a polite live region.",
      "className / style": "Root node class name and inline style; --presence-ring can override the avatar ring color.",
    },
    a11y: [
      "The stacked avatars are a single button whose aria-label includes the count and purpose, exposing the people popover with aria-haspopup and aria-expanded; it opens with Enter or Space from the keyboard.",
      "Hover or keyboard focus shows the name and status capsule without moving focus; when navigating by keyboard, ArrowLeft and ArrowRight move the label between members.",
      "The popover title and total are visible, and each row gives the name and status detail; with onPersonSelect set, each row becomes a button that closes the popover and returns focus to the trigger.",
      "Joins and leaves are announced through a polite region with role=\"status\", for example “Emma Collins joined”; row height animations for added, removed or reordered entries complete instantly under reduced motion.",
      "Online, idle and typing are distinguished by color and shape at once: idle avatars get a veil in the ring color, and the typing status dot stretches into a three-dot pulse, so color alone never carries the meaning.",
    ],
  },
} satisfies ItemDocs;
