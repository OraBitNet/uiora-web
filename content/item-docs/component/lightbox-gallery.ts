import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "images",
      description: "照片数组：{ src, width, height, alt, title?, caption? }；宽高用于保持原始比例。",
    },
    {
      name: "minColumnWidth",
      description: "瀑布流单列的最小宽度，列数随容器宽度重新计算。",
    },
    {
      name: "gap",
      description: "网格列与照片之间的间距。",
    },
    {
      name: "label",
      description: "图库与查看器的可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
      type: "string",
    },
    {
      name: "style",
      description: "根节点内联样式。",
      type: "CSSProperties",
    },
  ],
  a11y: [
    "图库是带名称的区域；每张照片都是原生按钮，名称为照片标题或 alt，并为提示图片状态。",
    "打开后查看器是带名称的模态 dialog；焦点进入关闭按钮并限制在对话框内，Escape 关闭并把焦点还给当前照片。",
    "左右方向键切图，加减号与 0 调整或复位缩放；切图结果通过礼貌状态播报，缩略条用 aria-current 标记当前项。",
    "reduced motion 下跳过来回飞行与惯性，只保留查看器的淡入淡出和即时定位。",
  ],
} satisfies ItemDocs;
