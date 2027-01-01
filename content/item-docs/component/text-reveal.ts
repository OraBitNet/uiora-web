import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "text",
      description: "要揭示的句子，用 \\n 指定强制断行；换行处单独成行揭示。",
    },
    {
      name: "as",
      description: "渲染的元素；p 从更宽的模糊起步，读起来更接近正文。",
    },
    {
      name: "delay",
      description: "第一个词升起前的等待秒数。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "id",
      description: "透传给标题或段落元素，供锚点引用。",
    },
  ],
  a11y: [
    "h1 到 h3 用 aria-label 读出整句，逐词片段标记 aria-hidden；渲染为 p 时无法命名，改用视觉隐藏的同句副本，避免读成一串孤立单词。",
    "入场由 CSS 在首帧播放，不等待水合，脚本加载慢时文字也不会停在隐藏状态。",
    "换行用块级行容器实现而不是 br，读屏器仍把整段当作一个句子；标题层级由 as 决定。",
    "reduced motion 下取消升起、模糊与羽化遮罩，只保留一次短淡入。",
  ],
  en: {
    props: {
      text: "The sentence to reveal; use \\n to force line breaks, with each break revealing on its own line.",
      as: "Element to render; p starts from a wider blur and reads closer to body text.",
      delay: "Number of seconds to wait before the first word rises.",
      className: "Class name appended to the root node.",
      id: "Passed through to the heading or paragraph element for anchor references.",
    },
    a11y: [
      "For h1 to h3, the whole sentence is read via aria-label and the word fragments are marked aria-hidden; when rendered as p, which cannot be named, a visually hidden copy of the same sentence is used instead to avoid reading a string of isolated words.",
      "The entrance plays via CSS on the first frame without waiting for hydration, so text does not stay hidden when scripts load slowly.",
      "Line breaks are implemented with block-level line containers rather than br, so screen readers still treat the whole passage as one sentence; the heading level is determined by as.",
      "Under reduced motion, the rise, blur, and feathered mask are removed, keeping only a single short fade-in.",
    ],
  },
} satisfies ItemDocs;
