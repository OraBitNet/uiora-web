import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "动作列表：{ label, icon, onSelect?, disabled? }，第一项离按钮最近。",
    },
    {
      name: "open",
      description: "受控打开状态。",
    },
    {
      name: "defaultOpen",
      description: "非受控初始打开状态。",
    },
    {
      name: "onOpenChange",
      description: "菜单开合回调。",
    },
    {
      name: "direction",
      description: "气泡移动方向。",
    },
    {
      name: "labelSide",
      description: "上下方向时标签在气泡的哪一侧。",
    },
    {
      name: "label",
      description: "触发器与菜单的可访问名称。",
    },
    {
      name: "icon",
      description: "触发器图标；打开时旋转 45 度，默认加号。",
    },
    {
      name: "size",
      description: "触发器直径（px），动作按钮为 80%。",
    },
    {
      name: "gap",
      description: "气泡之间的间距（px）。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "触发器带 aria-haspopup=menu、aria-expanded 与 aria-controls；动作是 role=menu 中的 menuitem。",
    "关闭时动作不可聚焦；键盘打开后焦点进入第一个可用动作，方向键与 Home/End 移动。",
    "Escape 关闭并把焦点还给触发器，Tab 关闭菜单后继续页面顺序；点击外部也会关闭。",
    "reduced motion 下去掉液态滤镜与位移，动作在原位淡入淡出。",
  ],
} satisfies ItemDocs;
