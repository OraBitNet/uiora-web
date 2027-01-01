import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "data",
      description: "根节点 { id, label, value?, children? }；分支总量自动由子节点求和。",
    },
    {
      name: "label",
      description: "图表名称、摘要与隐藏表格标题。",
    },
    {
      name: "formatValue",
      description: "格式化中心读数、提示与表格中的数值。",
    },
    {
      name: "depth",
      description: "中心同时可见的环数。",
    },
    {
      name: "size",
      description: "最大直径，像素。",
    },
    {
      name: "focus",
      description: "受控的聚焦节点 id。",
    },
    {
      name: "defaultFocus",
      description: "非受控时的初始聚焦节点。",
    },
    {
      name: "onFocusChange",
      description: "点击扇区或面包屑时回调新的聚焦节点 id。",
    },
    {
      name: "legend",
      description: "显示顶层分类图例。",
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
    "绘图区是可聚焦的 application，左右键切换同级扇区，上下键跨环移动，Enter/Space 进入分支，Backspace 或 Escape 返回上一级。",
    "面包屑按钮可随时跳回任意上级；读出行包含节点名称、数值与占父级比例。",
    "图例与扇区共享分类名称，颜色不是唯一信息载体；隐藏数据表保留完整层级。",
    "reduced motion 下旋转与缩放即时完成。",
  ],
} satisfies ItemDocs;
