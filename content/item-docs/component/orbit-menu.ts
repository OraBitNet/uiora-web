import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "actions",
      description: "三到六个径向动作：{ id, label, icon, done?, tone? }；tone 可为 neutral 或 danger。",
    },
    {
      name: "onAction",
      description: "选择并释放动作后以动作 id 回调。",
    },
    {
      name: "label",
      description: "触发器与菜单的可访问名称。",
    },
    {
      name: "radius",
      description: "动作围绕触发器排列的半径（px）。",
    },
    {
      name: "spread",
      description: "动作覆盖的总角度。",
    },
    {
      name: "direction",
      description: "扇形中心方向（度）；-90 表示向上。",
    },
    {
      name: "disabled",
      description: "禁用手势、点击与键盘展开。",
    },
    {
      name: "announce",
      description: "用礼貌 live region 播报完成文案。",
    },
    {
      name: "onOpenChange",
      description: "菜单打开或关闭时回调。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
      type: "string",
    },
    {
      name: "style",
      description: "根节点内联样式；可覆盖位置与层级。",
      type: "CSSProperties",
    },
  ],
  a11y: [
    "触发器带 aria-haspopup=menu、aria-expanded 与 aria-controls；关闭时动作容器 inert，打开后使用 roving tabindex。",
    "方向键可打开并移动，ArrowUp 首次聚焦末项，Home/End 到首尾，Enter 或 Space 执行，Escape 关闭并把焦点还给触发器。",
    "按住拖选使用角度、距离死区与磁吸提示，同时保留轻点展开作为完整替代入口；指针取消不会误执行动作。",
    "完成文案通过礼貌状态区域播报；reduced motion 下取消旋转、模糊与磁吸位移，并即时定位动作。",
  ],
} satisfies ItemDocs;
