import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "count",
      description: "受控的购物车数量。",
    },
    {
      name: "defaultCount",
      description: "非受控时的初始数量。",
    },
    {
      name: "onCountChange",
      description: "数量变化时回调。",
    },
    {
      name: "onAdd",
      description: "飞入副本落点并更新数量后回调，参数为被加入的商品。",
    },
    {
      name: "countLabel",
      description: "把数量格式化为读屏文案，例如“购物车 3 件商品”。",
    },
    {
      name: "...props",
      description: "其余 HTML 属性透传给根容器。",
    },
  ],
  a11y: [
    "加入按钮的可访问名称包含商品名；飞入副本是装饰并位于可访问树之外，不会抢走焦点。",
    "购物车数量通过 role=\"status\" 与 countLabel 播报；计数徽标本身对读屏器隐藏。",
    "reduced motion 下跳过飞入轨迹，数量与确认文案立即更新。",
  ],
} satisfies ItemDocs;
