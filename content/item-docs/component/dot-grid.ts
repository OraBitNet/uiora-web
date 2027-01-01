import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "gap",
      description: "点距（px），越小越密。",
    },
    {
      name: "dotSize",
      description: "静止状态下的点半径（px）。",
    },
    {
      name: "radius",
      description: "指针透镜半径（px）。",
    },
    {
      name: "strength",
      description: "透镜最强处把点推开的距离（px）。",
    },
    {
      name: "ripple",
      description: "点击或轻点时是否产生涟漪。",
    },
    {
      name: "fade",
      description: "是否让点阵向边缘淡出。",
    },
    {
      name: "color",
      description: "静止点颜色，默认使用 --border-strong。",
    },
    {
      name: "activeColor",
      description: "透镜与涟漪中的点颜色，默认使用 --accent。",
    },
    {
      name: "children",
      description: "覆盖在点阵上的内容，交互不受影响。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式；通常用来给画布高度。",
    },
  ],
  a11y: [
    "Canvas 完全装饰且不进入阅读顺序；点阵上的 children 仍是正常 DOM，链接与按钮保持可交互。",
    "键盘焦点由 children 自己管理；点阵不会拦截 Tab 或点击。",
    "reduced motion 下不产生位移与涟漪，仅在指针附近改变点的颜色。",
  ],
} satisfies ItemDocs;
