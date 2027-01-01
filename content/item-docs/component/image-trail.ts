import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "images",
      description: "按顺序出现的图片：{ src, alt? }。",
    },
    {
      name: "children",
      description: "覆盖在尾迹上的内容，链接与按钮保持可点击。",
    },
    {
      name: "spacing",
      description: "两张照片之间需要的指针移动距离（px）。",
    },
    {
      name: "lifetime",
      description: "每张照片从出现到消失的时长（毫秒）。",
    },
    {
      name: "size",
      description: "照片宽度（px）。",
    },
    {
      name: "aspectRatio",
      description: "照片宽高比。",
    },
    {
      name: "maxTilt",
      description: "满速移动时的最大倾斜角度。",
    },
    {
      name: "poolSize",
      description: "同屏复用的照片节点数量。",
    },
    {
      name: "intro",
      description: "首次进入视口时播放一段 S 形示范。",
    },
    {
      name: "disabled",
      description: "停止生成照片，并把触摸滚动交回页面。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式；通常用来给区域高度。",
    },
  ],
  a11y: [
    "尾迹照片全部装饰并对辅助技术隐藏；children 保持正常阅读顺序与交互。",
    "效果只响应指针，键盘与读屏器不会错过任何必要信息。",
    "reduced motion 下照片改为原位淡入淡出，不缩放、不倾斜、不漂移。",
  ],
} satisfies ItemDocs;
