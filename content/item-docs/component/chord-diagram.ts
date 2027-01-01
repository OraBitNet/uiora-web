import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "groups",
      description: "沿圆环顺序排列的分组 { id, label, category? }。",
    },
    {
      name: "matrix",
      description: "matrix[i][j] 表示 groups[i] 流向 groups[j] 的数值；对角线忽略。",
    },
    {
      name: "label",
      description: "描述流动内容，用作图表名称、摘要与数据表标题。",
    },
    {
      name: "categories",
      description: "分组色板 { id, label }；对应 groups 的 category。",
    },
    {
      name: "formatValue",
      description: "格式化读数、提示与表格中的数值。",
    },
    {
      name: "size",
      description: "最大直径，像素；容器更窄时自动缩小。",
    },
    {
      name: "active",
      description: "受控的隔离分组 id；设置后只突出与该组相关的弦。",
    },
    {
      name: "defaultActive",
      description: "非受控时的初始隔离分组。",
    },
    {
      name: "onActiveChange",
      description: "悬停或键盘切换分组时回调。",
    },
    {
      name: "legend",
      description: "是否显示分组图例及各组发出的总量。",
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
    "绘图区是可聚焦的 slider，左右键切换分组，上下键查看双向流量，Enter/Space 固定当前选择，Escape 取消。",
    "滑块用 aria-valuetext 读出分组的发送与接收总量；图例按钮与绘图区共享选中状态。",
    "悬停提示只是补充，键盘聚焦能获得同样的数值；隐藏数据表保留全部弦。",
    "reduced motion 下弦与高亮变化即时完成。",
  ],
} satisfies ItemDocs;
