import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "text",
      description: "标题文案。逐词类变体按空格拆词，逐字类变体保留原文。",
    },
    {
      name: "variant",
      description: "揭示样式：word 逐词从裁剪区升起，line 整行上移，blur 由模糊变清晰，tracking 字距由收紧展开，wipe 以柔边遮罩从左擦除。",
    },
    {
      name: "as",
      description: "渲染的标题层级，保持页面大纲正确。",
    },
    {
      name: "lines",
      description: "line 变体的显式断行；不传时整段文字作为一行揭示。",
    },
    {
      name: "once",
      description: "只在首次进入视口时播放；设为 false 则每次进入都重播。",
    },
    {
      name: "className",
      description: "追加在包裹节点上的类名。",
    },
    {
      name: "id",
      description: "透传给标题元素，供锚点与 aria-labelledby 引用。",
    },
  ],
  a11y: [
    "word、line、blur 与 tracking 变体把完整文案写在标题的 aria-label 上，拆分出的词与字符标记 aria-hidden，读屏器不会逐片读出。",
    "wipe 变体只渲染一份真实文本，柔边遮罩是纯视觉层，读屏器读到的就是普通标题。",
    "标题层级由 as 决定，按页面大纲在 h1 到 h3 之间选择，不要为了字号跳级；已经滚动到视口上方的标题会直接显示，不会停在隐藏状态。",
    "脚本迟到时样式表会在 2.4 秒后自行显示标题，内容不会因为动画而缺失。",
    "reduced motion 下揭示直接跳到最终状态，不做位移、模糊与遮罩扫过。",
  ],
  en: {
    props: {
      text: "Title text. Word-based variants split by spaces, while character-based variants keep the original.",
      variant: "Reveal style: word rises word by word from a clip area, line moves the whole line up, blur goes from blurred to clear, tracking expands from tight letter spacing, and wipe erases from the left with a soft-edged mask.",
      as: "Heading level to render, keeping the page outline correct.",
      lines: "Explicit line breaks for the line variant; when omitted, the whole text is revealed as one line.",
      once: "Play only on first entering the viewport; set to false to replay on every entry.",
      className: "Class name appended to the wrapper node.",
      id: "Passed through to the heading element for anchors and aria-labelledby references.",
    },
    a11y: [
      "The word, line, blur, and tracking variants put the full text on the heading's aria-label, and the split words and characters are marked aria-hidden so screen readers do not read them piece by piece.",
      "The wipe variant renders only a single real text; the soft-edged mask is a purely visual layer, so screen readers read it as an ordinary heading.",
      "The heading level is determined by as; choose between h1 and h3 according to the page outline and never skip levels just for font size; a heading already scrolled above the viewport displays immediately instead of staying hidden.",
      "If scripts arrive late, the stylesheet reveals the heading on its own after 2.4 seconds so content is never missing because of animation.",
      "Under reduced motion, the reveal jumps straight to the final state, with no displacement, blur, or mask sweep.",
    ],
  },
} satisfies ItemDocs;
