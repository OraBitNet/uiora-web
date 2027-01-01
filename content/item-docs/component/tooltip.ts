import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "content",
      description: "气泡内容；文本变化时交叉淡入并弹性调整尺寸。",
    },
    {
      name: "children",
      description: "触发元素，必须可聚焦并接受 ref。",
    },
    {
      name: "side",
      description: "气泡相对触发器的方向。",
    },
  ],
  a11y: [
    "气泡由 Radix Tooltip 承载并与触发器关联，悬停或聚焦打开，Escape 关闭；触发元素必须可聚焦。",
    "文本变化时交叉淡入并按新尺寸弹性调整，过渡结束后才卸载旧文本。",
    "reduced motion 下取消位移与尺寸弹性，只保留必要的淡入淡出。",
  ],
  en: {
    props: {
      content: "The tooltip content; when the text changes it cross-fades and resizes with a spring.",
      children: "The trigger element, which must be focusable and accept a ref.",
      side: "Direction of the tooltip relative to the trigger.",
    },
    a11y: [
      "The tooltip is backed by Radix Tooltip and associated with the trigger; hovering or focusing opens it, Escape closes it, and the trigger element must be focusable.",
      "When the text changes it cross-fades and springs to the new size, and the old text is only unmounted after the transition ends.",
      "Under reduced motion the translate and size spring are removed, keeping only the essential cross-fade.",
    ],
  },
} satisfies ItemDocs;
