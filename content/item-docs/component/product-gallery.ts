import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "colors",
      description: "颜色及对应的图片数组。每项包含 value、label、swatch、images 和可选 soldOut。",
    },
    {
      name: "sizes",
      description: "尺码可用 soldOut 标记全部售罄，或传入已售罄的颜色值数组。",
    },
    {
      name: "color",
      description: "受控颜色值。",
    },
    {
      name: "defaultColor",
      description: "初始颜色，默认选择首个可用颜色。",
    },
    {
      name: "onColorChange",
      description: "选择色块后返回颜色值。",
    },
    {
      name: "size",
      description: "受控尺码，null 表示待选择。",
    },
    {
      name: "defaultSize",
      description: "初始尺码。",
    },
    {
      name: "onSizeChange",
      description: "选中尺码或因换色而清空选择时回调。",
    },
    {
      name: "index",
      description: "受控主图下标，从 0 开始。",
    },
    {
      name: "defaultIndex",
      description: "初始主图下标。",
    },
    {
      name: "onIndexChange",
      description: "缩略图、按键或滑动切换主图时回调。",
    },
    {
      name: "zoom",
      description: "放大镜与全屏查看器的放大倍率。",
    },
    {
      name: "magnifier",
      description: "鼠标悬停时显示圆形放大镜。",
    },
    {
      name: "aspectRatio",
      description: "主图与缩略图的宽高比。",
    },
    {
      name: "label",
      description: "图库及查看器名称。",
    },
    {
      name: "header",
      description: "选项上方的内容，可放商品名称和价格。",
    },
    {
      name: "footer",
      description: "选项下方的内容，可放购物袋操作和库存摘要。",
    },
    {
      name: "className",
      description: "根元素附加样式类。",
    },
    {
      name: "isSoldOut(size, color)",
      description: "判断指定尺码在当前颜色下是否售罄。",
      type: "boolean",
    },
  ],
  a11y: [
    "主图按钮读出替代文本、序号与全屏操作。缩略图和规格选择使用分组键盘导航。",
    "售罄尺码同时显示删除线并标记 aria-disabled。查看器锁定焦点，关闭后返回主图。",
  ],
} satisfies ItemDocs;
