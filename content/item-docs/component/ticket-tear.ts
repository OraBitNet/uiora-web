import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "票面主体内容；高度由这里的排版决定，票根会跟随拉伸。",
    },
    {
      name: "stub",
      description: "票根内容，通常放置提示语、排号与座位号。",
    },
    {
      name: "torn",
      description: "受控撕票状态。从 true 改回 false 时票根重新进入并恢复初始状态。",
    },
    {
      name: "defaultTorn",
      description: "非受控模式下的初始撕票状态。",
    },
    {
      name: "onTornChange",
      description: "票根沿齿孔完全撕开后调用；可用它同步签到状态。",
    },
    {
      name: "stubWidth",
      description: "票根蓝色区域的宽度。演示使用 96 以匹配紧凑票面。",
    },
    {
      name: "label",
      description: "票根按钮的可访问名称，应说明撕下后会发生什么。",
    },
    {
      name: "className / style",
      description: "根节点附加样式类与内联变量；票面宽度通常由外层容器控制。",
      type: "string / React.CSSProperties",
    },
  ],
  a11y: [
    "票根是原生 button，可访问名称由 label 提供；Tab 聚焦后按 Enter 或空格即可完成撕票。",
    "拖拽与完成状态写入 aria-live=\"polite\" 的状态区，视觉上的孔位、纸纤维和不规则撕边不作为唯一信息。",
    "受控模式通过 torn 与 onTornChange 同步；重置为 false 时票根重新进入，键盘操作路径不变。",
    "减少动效时取消翻起旋转与掉落位移，只保留淡出，票根移除和状态播报仍然发生。",
  ],
} satisfies ItemDocs;
