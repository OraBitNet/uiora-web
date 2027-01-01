import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "tone",
      description: "聚光颜色。accent 使用强调色，neutral 使用前景色保持单色表面。",
    },
    {
      name: "spotlight",
      description: "关闭指针跟踪与聚光层，适合静态展示或 reduced motion 场景。",
    },
    {
      name: "...props",
      description: "其余属性透传给根节点，包括 children、className、style 与事件处理器。",
    },
  ],
  a11y: [
    "根节点是普通 div，不改变内部标题、链接与按钮的语义；需要分组或命名时由使用方在外层补充 section 或 aria-label。",
    "聚光层是纯装饰元素，aria-hidden 且 pointer-events: none，不参与可访问树，也不阻挡内容点击与文本选择。",
    "指针移动只更新装饰高光，不触发焦点变化或播报；键盘与读屏用户看到的始终是完整静态表面。",
    "tone 只影响装饰色，不承载信息；两种语气下正文都继承页面前景色，保持对比度。",
    "reduced motion 下只关闭高光透明度过渡；需要完全静止时传 spotlight={false}，不渲染聚光层。",
  ],
  en: {
    props: {
      tone: "Spotlight tint; accent uses the accent color, while neutral keeps the surface monochrome with the foreground color.",
      spotlight: "Turns pointer tracking and the spotlight layer off for static or reduced-motion contexts.",
      "...props": "Remaining attributes are passed through to the root node, including children, className, style and event handlers.",
    },
    a11y: [
      "The root is a plain div and does not change the semantics of headings, links or buttons inside; add a section or aria-label outside when the surface needs a name or grouping.",
      "The spotlight layer is purely decorative: it is aria-hidden with pointer-events: none, so it stays out of the accessibility tree and never blocks clicks or text selection.",
      "Pointer movement only updates the decorative highlight and never changes focus or triggers announcements; keyboard and screen-reader users always get the complete static surface.",
      "tone affects decoration only and carries no information; body content inherits the page foreground color in both tones, preserving contrast.",
      "Under reduced motion only the spotlight opacity transition is removed; pass spotlight={false} when the surface should be completely static and skip the layer entirely.",
    ],
  },
} satisfies ItemDocs;
