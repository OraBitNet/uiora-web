import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "notifications",
      description: "初始通知列表。组件挂载后维护自己的副本；每项包含 id、title、time，可选 description、read、tone 与 actor。",
    },
    {
      name: "label",
      description: "面板标题与铃铛触发器的可访问名称。",
    },
    {
      name: "onReadChange",
      description: "单条通知或 Mark all read 改变已读状态时调用。",
    },
    {
      name: "onDismiss",
      description: "单条通知被忽略或 Clear read 批量清除时调用。",
    },
    {
      name: "open",
      description: "受控的面板打开状态；不传时由组件内部维护。",
    },
    {
      name: "onOpenChange",
      description: "面板打开或关闭时调用。",
    },
    {
      name: "avoidCollisions",
      description: "空间不足时让面板翻转或平移以留在视口内。",
    },
  ],
  a11y: [
    "铃铛触发器提供包含未读数的可访问名称，未读徽标本身对读屏器隐藏；面板是带名称的 Popover。",
    "全部与未读视图使用 aria-pressed，通知行按钮用 aria-expanded 与 aria-controls 关联详情区域。",
    "标记已读、忽略与清空后焦点移到相邻行或视图按钮，所有操作结果写入 polite 实时区域。",
    "reduced motion 下铃铛旋转、面板缩放与行高展开都即时完成。",
  ],
  en: {
    props: {
      notifications: "Initial notifications. The component keeps its own copy after mount; each item has id, title, and time, with optional description, read, tone, and actor.",
      label: "Panel heading and the accessible name of the bell trigger.",
      onReadChange: "Called when a single notification or Mark all read changes its read state.",
      onDismiss: "Called when a notification is dismissed or Clear read removes several at once.",
      open: "Controlled open state; the component maintains its own state when omitted.",
      onOpenChange: "Called when the panel opens or closes.",
      avoidCollisions: "Whether the panel may flip or shift to stay inside the viewport.",
    },
    a11y: [
      "The bell trigger has an accessible name that includes the unread count, while the unread badge itself is hidden from screen readers; the panel is a named popover.",
      "All and Unread views use aria-pressed, and each notification row button connects to its details with aria-expanded and aria-controls.",
      "After marking read, dismissing, or clearing, focus moves to the next row or the view button, and every result is written to a polite live region.",
      "Under reduced motion the bell rotation, panel scale, and row height changes complete instantly.",
    ],
  },
} satisfies ItemDocs;
