import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "open / defaultOpen / onOpenChange",
      description: "受控或非受控的开合状态；关闭动画期间内容保持挂载。",
      type: "boolean / boolean / (open: boolean) => void",
      defaultNote: "false",
    },
    {
      name: "DialogTrigger / DialogClose",
      description: "打开与关闭对话框的触发器，asChild 时把样式与按压缩放交给子元素。",
      type: "Radix 原语",
    },
    {
      name: "title",
      description: "对话框标题，同时用作可访问名称。",
    },
    {
      name: "description",
      description: "标题下方的一句说明。",
    },
    {
      name: "...props",
      description: "其余属性透传给 Radix 内容节点，包括 className 与 onPointerDownOutside。",
    },
  ],
  a11y: [
    "根节点是 Radix Dialog：打开时焦点移入并困在对话框内，背景内容对辅助技术隐藏，关闭后焦点回到触发器。",
    "标题由 DialogTitle 渲染并作为可访问名称，说明由 DialogDescription 关联；按 Escape 或点击遮罩关闭。",
    "关闭动画等退出结束才卸载，动效尊重 prefers-reduced-motion，减弱时只保留淡出。",
  ],
  en: {
    props: {
      "open / defaultOpen / onOpenChange": "Controlled or uncontrolled open state; content stays mounted during the closing animation.",
      "DialogTrigger / DialogClose": "Triggers that open and close the dialog; with asChild the styles and press scale go to the child element.",
      title: "Dialog title, also used as the accessible name.",
      description: "A one-line hint below the title.",
      "...props": "Remaining attributes pass through to the Radix content node, including className and onPointerDownOutside.",
    },
    a11y: [
      "The root is a Radix Dialog: on open, focus moves in and is trapped inside, background content is hidden from assistive tech, and focus returns to the trigger on close.",
      "The title is rendered by DialogTitle and used as the accessible name; the description is associated via DialogDescription; close with Escape or by clicking the overlay.",
      "Unmounts only after the closing animation ends; motion respects prefers-reduced-motion and keeps only a fade when reduced.",
    ],
  },
} satisfies ItemDocs;
