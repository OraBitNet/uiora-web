import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "orientation",
      description: "可滚动的轴。",
    },
    {
      name: "fade",
      description: "边缘渐隐长度（px）；0 关闭渐隐。",
    },
    {
      name: "scrollbars",
      description: "auto 在滚动或悬停时显示滚动条；always 在溢出时常驻。",
    },
    {
      name: "hideDelay",
      description: "停止滚动后滚动条停留的时长（ms）。",
    },
    {
      name: "maxHeight",
      description: "视口最大高度，适合随内容增长的纵向区域。",
    },
    {
      name: "snap",
      description: "传给视口的 scroll-snap-type，例如 \"x mandatory\"；子项自行设置 scroll-snap-align。",
    },
    {
      name: "label",
      description: "可访问名称；提供后视口成为可聚焦、可按键滚动的 region。",
    },
    {
      name: "wheelToHorizontal",
      description: "把纵向滚轮转为横向滚动，用于横向区域。",
    },
    {
      name: "viewportClassName",
      description: "视口节点的类名。",
    },
    {
      name: "viewportStyle",
      description: "视口节点的内联样式。",
    },
    {
      name: "onScroll",
      description: "滚动事件回调。",
    },
    {
      name: "onEdgeChange",
      description: "内容开始或停止超出某条边时回调。",
    },
    {
      name: "...props",
      description: "其余属性透传给根节点。",
    },
  ],
  a11y: [
    "视口可聚焦（tabIndex=0）；提供 label 时成为带名称的 region，方向键与翻页键可滚动。",
    "滚动条轨道对辅助技术隐藏（aria-hidden），滚动仍走原生，内容按普通文本阅读。",
    "边缘渐隐只是视觉提示，不承载唯一信息。",
  ],
  en: {
    props: {
      orientation: "The scrollable axis.",
      fade: "Edge fade length (px); 0 disables the fade.",
      scrollbars: "auto shows scrollbars while scrolling or hovering; always keeps them visible when overflowing.",
      hideDelay: "How long (ms) the scrollbar stays after scrolling stops.",
      maxHeight: "Maximum height of the viewport, suitable for vertical areas that grow with content.",
      snap: "scroll-snap-type passed to the viewport, e.g. “x mandatory”; children set scroll-snap-align themselves.",
      label: "Accessible name; when provided, the viewport becomes a focusable region scrollable by keyboard.",
      wheelToHorizontal: "Convert vertical wheel input into horizontal scrolling, for horizontal areas.",
      viewportClassName: "Class name of the viewport node.",
      viewportStyle: "Inline style of the viewport node.",
      onScroll: "Scroll event callback.",
      onEdgeChange: "Callback when content starts or stops overflowing a particular edge.",
      "...props": "Remaining attributes are passed through to the root node.",
    },
    a11y: [
      "The viewport is focusable (tabIndex=0); when a label is provided it becomes a named region, scrollable with arrow and page keys.",
      "The scrollbar tracks are hidden from assistive technology (aria-hidden); scrolling remains native and content reads as normal text.",
      "Edge fades are only visual hints and never carry the sole information.",
    ],
  },
} satisfies ItemDocs;
