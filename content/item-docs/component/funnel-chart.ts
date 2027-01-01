import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "stages",
      description: "漏斗阶段 { key, label, value?, values? }；values 按分段 key 提供数值。",
    },
    {
      name: "segments",
      description: "分段 { key, label }，用于 total 与 split 视图。",
    },
    {
      name: "label",
      description: "描述统计对象，用作图表名称、摘要、提示与表格标题。",
    },
    {
      name: "unit",
      description: "追加在数值后的单位。",
    },
    {
      name: "view",
      description: "视图：total 合并为单带，split 按分段拆分，也可传单个分段 key。",
    },
    {
      name: "flow",
      description: "是否在漏斗中流动粒子。",
    },
    {
      name: "orientation",
      description: "布局方向：auto 按容器宽度决定，或强制 horizontal / vertical。",
    },
    {
      name: "height",
      description: "水平模式下漏斗区域厚度，像素。",
    },
    {
      name: "formatValue",
      description: "格式化提示与表格中的数值。",
    },
    {
      name: "activeIndex",
      description: "受控的聚焦步骤索引。",
    },
    {
      name: "defaultActiveIndex",
      description: "非受控时的初始聚焦步骤。",
    },
    {
      name: "onActiveChange",
      description: "聚焦步骤变化时回调。",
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
    "漏斗是带可访问名称的 figure；绘图区是可聚焦的 slider，方向键在步骤之间移动，Escape 清除聚焦。",
    "aria-valuetext 读出当前步骤与数值，礼貌实时区域补充相对上一步及起点的转化率。",
    "流动粒子是装饰并对读屏器隐藏；隐藏数据表保留每个阶段的完整数值。",
    "reduced motion 下停止粒子动画，步骤高亮即时切换。",
  ],
} satisfies ItemDocs;
