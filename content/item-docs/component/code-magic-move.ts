import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "steps",
      description: "按顺序展示的代码版本。",
    },
    {
      name: "language",
      description: "轻量语法高亮的语言标识。",
    },
    {
      name: "filename",
      description: "头部显示的文件名。",
    },
    {
      name: "value",
      description: "受控的当前步骤索引。",
    },
    {
      name: "defaultValue",
      description: "非受控初始步骤。",
    },
    {
      name: "onValueChange",
      description: "开始切换到新步骤时回调。",
    },
    {
      name: "autoPlay",
      description: "自动轮播各步骤并循环。",
    },
    {
      name: "interval",
      description: "每步停留的秒数。",
    },
    {
      name: "speed",
      description: "每次过渡的速度倍率。",
    },
    {
      name: "paused",
      description: "暂停自动播放，手动步骤仍可动画。",
    },
    {
      name: "accent",
      description: "光标、变更行与激活圆点的强调色。",
    },
    {
      name: "label",
      description: "区域可访问名称。",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
    {
      name: "style",
      description: "根节点内联样式。",
    },
  ],
  a11y: [
    "根区域有可读名称；代码区是可聚焦分组，名称包含当前步骤位置，并提供当前步骤完整源码的隐藏 pre。",
    "左右或上下方向键切换版本，Home/End 跳到首尾；上一步、下一步、每个步骤圆点与播放/暂停都是带名称的真实按钮。",
    "步骤切换通过礼貌播报说明标题与增删行数；变更同时用行号带、文字计数与说明表达，不只靠颜色。",
    "reduced motion 下关闭自动播放并在一帧内完成步骤切换。",
  ],
} satisfies ItemDocs;
