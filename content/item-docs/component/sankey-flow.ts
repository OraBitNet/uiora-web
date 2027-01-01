import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "nodes",
      description: "节点 { id, label, column? }，按列内堆叠顺序排列。",
    },
    {
      name: "links",
      description: "流带 { source, target, value }，连接两个节点 id。",
    },
    {
      name: "label",
      description: "图表名称、摘要与隐藏表格标题。",
    },
    {
      name: "columns",
      description: "每列上方显示的阶段名称。",
    },
    {
      name: "unit",
      description: "数值单位。",
    },
    {
      name: "totalLabel",
      description: "首列合计的名称，用于占比文案。",
    },
    {
      name: "formatValue",
      description: "格式化读数、提示与表格中的数值。",
    },
    {
      name: "height",
      description: "绘图区高度，像素。",
    },
    {
      name: "particles",
      description: "受控的粒子流动开关。",
    },
    {
      name: "defaultParticles",
      description: "非受控时的初始粒子状态。",
    },
    {
      name: "onParticlesChange",
      description: "粒子开关变化时回调。",
    },
    {
      name: "particleToggle",
      description: "显示内置的 Flow 切换按钮。",
    },
    {
      name: "emptyLabel",
      description: "无数据时的占位文案。",
    },
    {
      name: "ref",
      description: "转发到根 figure 的 ref。",
    },
    {
      name: "className",
      description: "追加在根元素上的类名。",
    },
  ],
  a11y: [
    "绘图区是可聚焦的 application，方向键在节点之间移动并突出相关流带，Escape 清除聚焦。",
    "悬停或触摸节点可沿路径查看下游分配，读出行提供数值与占比；Flow 切换通过 aria-pressed 表达。",
    "粒子是装饰并对读屏器隐藏；隐藏数据表保留全部节点与连接。",
    "reduced motion 下粒子停止、流带高亮即时切换。",
  ],
} satisfies ItemDocs;
