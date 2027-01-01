import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "状态文案，保持一行短句；文案变化时新文字在原位升起。",
    },
    {
      name: "active",
      description: "为 true 时高光持续扫过，为 false 时高光移出、文字回到实色。",
    },
    {
      name: "duration",
      description: "单次扫过所需的秒数，数值越大越平缓。",
    },
    {
      name: "as",
      description: "渲染的元素。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "id",
      description: "透传给根节点元素。",
    },
  ],
  a11y: [
    "进行中时根节点带 aria-busy，读屏器知道这一行还在生成；完成播报需由使用者在自己的实时区域完成。",
    "高光是由当前文字色混出的渐层并裁在字上；forced-colors 模式或浏览器不支持 color-mix 时回落到实色填充，文字始终可读。",
    "文案变化时旧文字淡出、新文字升起，宽度按弹簧跟随；读屏器读到的是当前文案。",
    "reduced motion 下不循环扫光，只保留淡入淡出；标签页隐藏或离开视口时扫光自动暂停。",
  ],
  en: {
    props: {
      children: "Status text, kept to a short single line; when the text changes, new text rises in place.",
      active: "When true, the highlight keeps sweeping; when false, the highlight moves away and the text returns to solid color.",
      duration: "Seconds per single sweep; larger values are gentler.",
      as: "Element to render.",
      className: "Class name appended to the root node.",
      id: "Passed through to the root element.",
    },
    a11y: [
      "While in progress, the root node has aria-busy so screen readers know this line is still generating; announcing completion is up to the user's own live region.",
      "The highlight is a gradient mixed from the current text color and clipped to the glyphs; in forced-colors mode or when the browser does not support color-mix it falls back to a solid fill, so text stays readable.",
      "When the text changes, old text fades out and new text rises, with the width following a spring; screen readers read the current text.",
      "Under reduced motion, the sweeping light does not loop, keeping only the fade; the sweep pauses automatically when the tab is hidden or the element leaves the viewport.",
    ],
  },
} satisfies ItemDocs;
