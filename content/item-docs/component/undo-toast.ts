import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items / defaultItems / onItemsChange",
      description: "受控或非受控的行数据；移除后保留原下标，撤销时回到原位。",
      type: "T[] / T[] / (items: T[]) => void",
    },
    {
      name: "label",
      description: "列表的可访问名称，也是公告中提到的区域。",
    },
    {
      name: "getKey / renderItem",
      description: "行键与行渲染。context 提供 removed、restoring、restoredAt、index 与 remove(kind)。",
      type: "(item: T) => string / (item: T, context: UndoRowContext) => ReactNode",
    },
    {
      name: "actions / noun",
      description: "行操作 { id, label, done, icon? } 与单复数名词，如 [\"message\", \"messages\"]，用于汇总提示。",
      type: "UndoAction[] / [string, string]",
      defaultNote: "归档与删除 / 按动作推断",
    },
    {
      name: "duration / pauseOnHover",
      description: "撤销窗口的毫秒数与悬停、聚焦、标签页隐藏时暂停倒计时。",
      type: "number / boolean",
      defaultNote: "6000 / true",
    },
    {
      name: "onRemove / onUndo / onCommit",
      description: "移除即时回调，以及撤销或超时保留后的回调；返回 Promise 时显示提交中，失败则回滚。",
      type: "(item, kind) => void / (entries) => void | Promise<void>",
    },
    {
      name: "undoShortcut",
      description: "支持 Cmd/Ctrl+Z 全局撤销；在输入框内不接管，Escape 直接把当前批次保留。",
    },
    {
      name: "toastPlacement / empty / ref",
      description: "提示贴容器底部还是视口；empty 为空列表占位。ref 暴露 remove、undo 与 commit。",
      type: "\"container\" | \"viewport\" / ReactNode / Ref<UndoToastHandle>",
      defaultNote: "\"container\"",
    },
    {
      name: "UndoToastRow",
      description: "列表行：可聚焦的 group，title 与 description 同行，snippet 作第三行；悬停或聚焦时用操作替换 meta 行；shortcuts 映射动作 id 到单键。",
      type: "{ title, leading?, description?, snippet?, meta?, actions?, shortcuts?, onShortcut?, label?, unread? }",
    },
    {
      name: "UndoToastRowAction",
      description: "行内图标按钮，带可访问名称，shortcut 会显示在 tooltip 中。",
      type: "{ label, icon, onClick?, shortcut? }",
    },
  ],
  a11y: [
    "列表是带名称的 list；每行是可聚焦的 group，悬停或聚焦时才显现的操作也有名称与快捷键提示。",
    "移除与撤销通过 aria-live 公告，描述被影响的条目与动作；撤销后焦点回到恢复的那一行。",
    "提示内的撤销按钮与 Cmd/Ctrl+Z 等价，Escape 直接把批次保留；输入框内不接管快捷键。",
    "倒计时环对读屏器隐藏，剩余秒数只作视觉参考；悬停、聚焦或标签页隐藏时暂停，reduced motion 下停在静态剩余时间。",
  ],
  en: {
    props: {
      "items / defaultItems / onItemsChange": "Controlled or uncontrolled row data; a removed row keeps its original index and returns to that place on undo.",
      label: "Accessible name of the list, and the region mentioned in announcements.",
      "getKey / renderItem": "Row key and row renderer. context provides removed, restoring, restoredAt, index and remove(kind).",
      "actions / noun": "Row actions { id, label, done, icon? } and singular and plural nouns such as [\"message\", \"messages\"], used in the summary message.",
      "duration / pauseOnHover": "Milliseconds of the undo window and whether the countdown pauses on hover, focus or a hidden tab.",
      "onRemove / onUndo / onCommit": "Immediate callback on removal, and the callback after undo or after keeping past the timeout; a returned Promise shows a committing state and rolls back on failure.",
      undoShortcut: "Supports Cmd/Ctrl+Z for a global undo; it is not taken over inside input fields, and Escape keeps the current batch right away.",
      "toastPlacement / empty / ref": "Whether the toast sticks to the bottom of the container or the viewport; empty is the placeholder for an empty list. ref exposes remove, undo and commit.",
      UndoToastRow: "List row: a focusable group, with title and description on one line and snippet as the third line; on hover or focus the actions replace the meta line; shortcuts maps action ids to single keys.",
      UndoToastRowAction: "Inline icon button with an accessible name; shortcut is shown in the tooltip.",
    },
    a11y: [
      "The list is a named list; each row is a focusable group, and the actions revealed on hover or focus also have names and shortcut hints.",
      "Removal and undo are announced through aria-live, describing the affected items and the action; after undo, focus returns to the restored row.",
      "The undo button in the toast is equivalent to Cmd/Ctrl+Z, and Escape keeps the batch right away; the shortcut is not taken over inside input fields.",
      "The countdown ring is hidden from screen readers and the remaining seconds are visual only; it pauses on hover, focus or a hidden tab, and under reduced motion it rests at a static remaining time.",
    ],
  },
} satisfies ItemDocs;
