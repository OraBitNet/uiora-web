import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "code",
      description: "展示与复制的源码。",
    },
    {
      name: "filename",
      description: "头部显示的文件名，同时进入区块的可访问名称。",
    },
    {
      name: "language",
      description: "头部语言标签与轻量语法高亮使用的语言标识，大小写与前导点会被归一化。",
    },
    {
      name: "maxLines",
      description: "超过该行数时折叠，并在原位提供展开其余行的开关。",
    },
  ],
  a11y: [
    "整块是带 aria-label 的 section，文件名优先、其次语言；源码区是可聚焦的 role=\"region\" 滚动区域，名称是「Selectable source code」，便于键盘取文本。",
    "源码区本身是一个 Tab 停点，其后依次是展开开关与复制按钮：展开开关用 aria-expanded 与 aria-controls 指向源码区，Enter 或空格切换。",
    "文件名与展开文案切换时读屏读的是隐藏的完整文本，动画层 aria-hidden；复制结果由复制按钮的名称变化（Copied 与 Copy failed）表达。",
    "reduced motion 下高度弹簧、换行文字与箭头旋转即时完成；是否折叠只由 maxLines 与行数决定，窄屏下结构不变。",
  ],
  en: {
    props: {
      code: "The source code to display and copy.",
      filename: "The file name shown in the header, also part of the block's accessible name.",
      language: "The language identifier used for the header language label and lightweight syntax highlighting; case and a leading dot are normalized.",
      maxLines: "Collapses when it exceeds this many lines and offers an inline toggle to expand the remaining lines.",
    },
    a11y: [
      "The whole block is a section with aria-label, preferring the file name and then the language; the source area is a focusable role=\"region\" scroll area named “Selectable source code”, making it easy to grab text with the keyboard.",
      "The source area itself is one Tab stop, followed by the expand toggle and the copy button; the expand toggle uses aria-expanded and aria-controls pointing to the source area, toggled with Enter or Space.",
      "When the file name and expand label switch, screen readers read a hidden full text and the animated layer is aria-hidden; the copy result is conveyed by the copy button's changing name (Copied and Copy failed).",
      "Under reduced motion, the height spring, wrapping text and arrow rotation complete instantly; whether it collapses is determined only by maxLines and the line count, and the structure is unchanged on narrow screens.",
    ],
  },
} satisfies ItemDocs;
