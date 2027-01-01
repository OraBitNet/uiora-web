import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "axes",
      description: "从顶部顺时针排列的指标轴；支持 3 至 8 个。",
    },
    {
      name: "series",
      description: "最多三个对比档案；额外档案仍保留在隐藏表格中但不绘制。",
    },
    {
      name: "label",
      description: "描述对比对象，用作图表名称、摘要和数据表标题。",
    },
    {
      name: "max",
      description: "所有轴的默认最大值；单轴可通过 axis.max 覆盖。",
    },
    {
      name: "rings",
      description: "同心参考环数量。",
    },
    {
      name: "size",
      description: "最大网格直径，像素；容器更窄时自动缩小。",
    },
    {
      name: "formatValue",
      description: "格式化提示与表格中的数值，参数包含所属轴。",
    },
    {
      name: "activeAxis",
      description: "受控的聚焦轴 key。",
    },
    {
      name: "defaultActiveAxis",
      description: "非受控时的初始聚焦轴。",
    },
    {
      name: "onActiveAxisChange",
      description: "聚焦轴变化时回调。",
    },
    {
      name: "legend",
      description: "显示档案名称与线型图例。",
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
    "雷达图是带可访问名称的 figure；绘图区是可聚焦的 slider，方向键在轴之间移动，Escape 清除聚焦。",
    "aria-valuetext 读出当前轴与对比值；图例可固定要查看的城市，名称与线型同时区分数据。",
    "隐藏数据表保留所有档案与轴值，包括未绘制的档案。",
    "reduced motion 下形状切换即时完成。",
  ],
} satisfies ItemDocs;
