import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "open / defaultOpen / onOpenChange",
      description: "受控或非受控的开合状态。",
      type: "boolean / boolean / (open: boolean) => void",
      defaultNote: "false",
    },
    {
      name: "DrawerTrigger / DrawerClose",
      description: "打开与关闭抽屉的触发器，可交给子元素承担。",
      type: "Radix 原语",
    },
    {
      name: "title / description",
      description: "抽屉标题与副文案；标题同时作为可访问名称。",
      type: "string / string",
    },
    {
      name: "side",
      description: "面板贴附的边；拖动超出阈值或按 Escape 关闭。",
    },
    {
      name: "container",
      description: "把抽屉渲染在指定元素内并贴合其边缘；该元素需 position: relative 与 overflow: hidden。",
    },
    {
      name: "...props",
      description: "其余属性透传给 Radix 内容节点。",
    },
  ],
  a11y: [
    "抽屉是 Radix Dialog 的侧向变体：焦点移入并困在面板内，背景 inert，关闭后焦点回到触发器。",
    "标题与说明由 Radix 关联；Escape、关闭按钮拖拽甩出都走同一条退出动画，面板在动画结束后才卸载。",
    "支持 side 四向与 container 容器模式；reduced motion 下位移与阴影过渡关闭，只做淡出。",
  ],
  en: {
    props: {
      "open / defaultOpen / onOpenChange": "Controlled or uncontrolled open state.",
      "DrawerTrigger / DrawerClose": "The triggers that open and close the drawer; the behavior can be delegated to a child element.",
      "title / description": "Drawer title and supporting copy; the title also serves as the accessible name.",
      side: "The edge the panel attaches to; dragging past the threshold or pressing Escape closes it.",
      container: "Renders the drawer inside the given element and aligns it to that element's edges; the element needs position: relative and overflow: hidden.",
      "...props": "Remaining props are forwarded to the Radix content node.",
    },
    a11y: [
      "The drawer is a side variant of the Radix Dialog: focus moves in and is trapped inside the panel, the background is inert, and focus returns to the trigger after closing.",
      "The title and description are associated by Radix; Escape, the close button, and dragging the panel out all go through the same exit animation, and the panel is only unmounted after the animation ends.",
      "Supports all four side directions and the container mode; under reduced motion the translate and shadow transitions are disabled, leaving only a fade-out.",
    ],
  },
} satisfies ItemDocs;
