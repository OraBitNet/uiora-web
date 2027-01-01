import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "toast / update / dismiss",
      description: "来自 useToastStack。toast 显示一条并返回 id；update 原位移形为新的类型与文案并重启计时；dismiss 关闭一条或全部。",
      type: "(options: ToastOptions) => string / (id, patch) => void / (id?: string) => void",
    },
    {
      name: "ToastOptions",
      description: "type 为 success、info、warning、error 或 loading；传 action 时在卡片内显示操作按钮。loading 默认等待 update；duration 传 Infinity 可常驻。",
      type: "{ id?, type?, title, description?, action?, duration? }",
    },
    {
      name: "duration / limit",
      description: "ToastStackProvider 的基础存活时长与队列上限；警告与错误停留时间更长，超出上限的最旧一条被丢弃。",
      type: "number / number",
    },
    {
      name: "label / position",
      description: "区域的访问名称与停靠角；触屏上居中显示。",
      type: "string / \"bottom-left\" | \"bottom-right\" | \"bottom-center\"",
      defaultNote: "\"Notifications\" / \"bottom-right\"",
    },
    {
      name: "contained / visibleToasts",
      description: "contained 时贴最近的定位祖先而不是视口，适合预览；visibleToasts 控制折叠时最多露出几条。",
      type: "boolean / number",
      defaultNote: "false / 3",
    },
    {
      name: "hotkey",
      description: "Alt+T 把焦点送到最前面的一条并展开堆叠，名称里会标注该快捷键。",
    },
  ],
  a11y: [
    "堆叠是带名称的 region，aria-live=\"polite\"、aria-relevant=\"additions text\"；新消息进入时只播报新增内容。",
    "折叠只露出最前面的若干条，其余标记 inert；Alt+T 把焦点送到最前一条并展开，关闭后焦点移向下一条或原位置。",
    "每张卡片上的操作是原生按钮，类型图标同时有文字标题，颜色不是唯一线索。",
    "悬停、键盘聚焦或轻点会展开堆叠并暂停所有计时；reduced motion 下取消缩放与滑动，只保留淡入淡出。",
  ],
  en: {
    props: {
      "toast / update / dismiss": "From useToastStack. toast shows one toast and returns its id; update morphs it in place to a new type and copy and restarts its timer; dismiss closes one toast or all of them.",
      ToastOptions: "type is success, info, warning, error or loading; when action is passed, an action button is shown inside the card. loading waits for update by default; duration Infinity keeps it persistent.",
      "duration / limit": "Base lifetime and queue limit of ToastStackProvider; warnings and errors stay longer, and the oldest toast beyond the limit is dropped.",
      "label / position": "Accessible name of the region and its docking corner; it is centered on touch screens.",
      "contained / visibleToasts": "contained anchors to the nearest positioned ancestor instead of the viewport, which suits previews; visibleToasts controls how many are exposed when collapsed.",
      hotkey: "Alt+T sends focus to the frontmost toast and expands the stack, and the shortcut is noted in the name.",
    },
    a11y: [
      "The stack is a named region with aria-live=\"polite\" and aria-relevant=\"additions text\", so only new content is announced when messages arrive.",
      "Collapsing exposes only the frontmost toasts and marks the rest inert; Alt+T sends focus to the frontmost toast and expands the stack, and after closing, focus moves to the next toast or the original place.",
      "Each card's action is a native button, and the type icon is accompanied by a text title, so color is never the only cue.",
      "Hover, keyboard focus or a tap expands the stack and pauses all timers; under reduced motion scaling and sliding are dropped, leaving only fades.",
    ],
  },
} satisfies ItemDocs;
