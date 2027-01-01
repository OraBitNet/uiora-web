import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "要播放的文案，建议是标题或一行短句。",
    },
    {
      name: "variant",
      description: "字母的运动形状：wave 沿行滚过、bounce 原地弹跳、scatter 从随机位置散落；切换时只让字母归位，不重播。",
    },
    {
      name: "hover",
      description: "指针掠过字母时，从该字母向外扩散一圈涟漪；沿行移动会带起一小段跟随的涌动。触摸设备不触发。",
    },
    {
      name: "playOnView",
      description: "首次进入视口时自动播放一次。",
    },
    {
      name: "as",
      description: "渲染的外层元素，按页面大纲选择标题层级。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名，字号与字体在这里设置。",
    },
    {
      name: "style",
      description: "透传给根节点的内联样式。",
    },
    {
      name: "id",
      description: "透传给根节点元素。",
    },
  ],
  a11y: [
    "整句文案写在一份视觉隐藏的文本里，逐字拆分的那一层标记 aria-hidden，读屏器读到的永远是完整的一行而不是逐字。",
    "字母的位移、旋转与着色都是纯视觉变化，不改变文本内容；标题层级由 as 决定，按页面大纲选择。",
    "播放在指针掠过字母、首次进入视口与命令式 play(from) 时触发，并从指针所在字母向外扩散；variant 变化只让字母归位，不重播。",
    "触摸设备不响应悬停播放，避免滚动时误触；scatter 的随机位移是确定性的，每次重播一致。",
    "reduced motion 下不播放位移与旋转，文字保持静止并直接显示为最终状态。",
  ],
  en: {
    props: {
      children: "Text to play, ideally a heading or a single short line.",
      variant: "Motion shape of the letters: wave rolls along the line, bounce hops in place, scatter drops in from random positions; switching only settles the letters without replaying.",
      hover: "When the pointer passes over a letter, a ripple spreads outward from that letter; moving along the line builds a small following surge. Not triggered on touch devices.",
      playOnView: "Automatically play once on first entering the viewport.",
      as: "Outer element to render; choose the heading level according to the page outline.",
      className: "Class name appended to the root node; set font size and family here.",
      style: "Inline style passed through to the root node.",
      id: "Passed through to the root element.",
    },
    a11y: [
      "The whole sentence is written in a single visually hidden text, and the character-split layer is marked aria-hidden, so screen readers always read the complete line rather than character by character.",
      "Letter displacement, rotation, and coloring are purely visual changes that do not alter the text; the heading level is determined by as, chosen according to the page outline.",
      "Playback is triggered when the pointer passes over letters, on first entering the viewport, and by the imperative play(from), spreading outward from the letter under the pointer; a variant change only settles the letters without replaying.",
      "Touch devices do not respond to hover playback, avoiding accidental triggers while scrolling; scatter's random displacement is deterministic and consistent on every replay.",
      "Under reduced motion, displacement and rotation do not play; the text stays still and displays directly in its final state.",
    ],
  },
} satisfies ItemDocs;
