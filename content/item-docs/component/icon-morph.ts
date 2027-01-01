import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "name",
      description: "选择要渲染的双状态图标。",
    },
    {
      name: "state",
      description: "第二个状态：菜单到关闭、播放到暂停、加号或复制到勾、太阳到月亮、箭头转向、铃铛开启、爱心点亮。",
    },
    {
      name: "size",
      description: "渲染尺寸（px）。",
    },
    {
      name: "strokeWidth",
      description: "24 单位网格上的描边宽度。",
    },
    {
      name: "...props",
      description: "其余属性透传给 svg。",
    },
  ],
  a11y: [
    "图标本身对读屏器隐藏，外层按钮负责 aria-label 与 aria-pressed。",
    "不要用形变作为唯一的状态提示，必须同时更新可访问名称或状态。",
    "reduced motion 下取消位移与旋转，只保留必要的淡入淡出。",
  ],
  en: {
    props: {
      name: "Selects which two-state icon to render.",
      state: "The second state: menu to close, play to pause, plus or copy to check, sun to moon, chevron turned, bell on, heart filled.",
      size: "Render size (px).",
      strokeWidth: "Stroke width on the 24-unit grid.",
      "...props": "Remaining props are forwarded to the svg.",
    },
    a11y: [
      "The icon itself is hidden from screen readers; the outer button is responsible for aria-label and aria-pressed.",
      "Don't use the morph as the only state cue; always also update the accessible name or state.",
      "Under reduced motion, drop translation and rotation, keeping only the necessary fade.",
    ],
  },
} satisfies ItemDocs;
