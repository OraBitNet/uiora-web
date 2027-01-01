import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "SwipeActions label",
      description: "必填，列表的可访问名称。",
      type: "string",
    },
    {
      name: "SwipeActions children",
      description: "必填，直接子元素是 SwipeActionsRow，按条目 id 设 key；移除一项时高度收拢。",
      type: "ReactNode",
    },
    {
      name: "SwipeActions className",
      description: "追加在外层表面上的类名。",
      type: "string",
    },
    {
      name: "SwipeActionsRow label",
      description: "必填，这一行「更多操作」按钮的名称，通常用条目标题。",
      type: "string",
    },
    {
      name: "SwipeActionsRow leading",
      description: "左侧操作，右滑露出；整行滑动时第一个提交。",
      type: "SwipeAction[]",
      defaultNote: "[]",
    },
    {
      name: "SwipeActionsRow trailing",
      description: "右侧操作，左滑露出；整行滑动时最后一个提交。",
      type: "SwipeAction[]",
      defaultNote: "[]",
    },
    {
      name: "SwipeActionsRow fullSwipe",
      description: "允许长滑或快滑直接提交最外侧的操作。",
      type: "boolean",
      defaultNote: "true",
    },
    {
      name: "SwipeActionsRow children",
      description: "必填，行内容，高度不小于 64。",
      type: "ReactNode",
    },
    {
      name: "SwipeActionsRow className",
      description: "追加在这一行上的类名。",
      type: "string",
    },
    {
      name: "SwipeAction label / icon / onSelect",
      description: "必填。露出操作与菜单共用同一份动作；移除条目就在 onSelect 里做，不要另建菜单。",
      type: "string / ReactNode / () => void",
    },
    {
      name: "SwipeAction tone",
      description: "露出操作的填充。危险动作配一个说明结果的标签。",
      type: "\"neutral\" | \"accent\" | \"danger\"",
      defaultNote: "\"neutral\"",
    },
    {
      name: "SwipeAction keepRow",
      description: "操作后弹回原位而不是滑走，用于「标记未读」这类不删除条目的动作。",
      type: "boolean",
    },
  ],
  a11y: [
    "列表是带 aria-label 的 ul，行是 li；每行都有同名的更多操作菜单，手势不是唯一入口。",
    "露出的操作按钮对读屏器隐藏且不在 Tab 顺序里；执行移除后焦点交给相邻行。",
    "Escape 收起打开的行；菜单内用方向键移动，Enter 或 Space 执行。",
  ],
  en: {
    props: {
      "SwipeActions label": "Required. The accessible name of the list.",
      "SwipeActions children": "Required. Direct children are SwipeActionsRow, keyed by item id; removing an item collapses its height.",
      "SwipeActions className": "Class name appended to the outer surface.",
      "SwipeActionsRow label": "Required. The name of this row's “more actions” button, usually the item title.",
      "SwipeActionsRow leading": "Leading actions revealed by swiping right; the first one is committed on a full-row swipe.",
      "SwipeActionsRow trailing": "Trailing actions revealed by swiping left; the last one is committed on a full-row swipe.",
      "SwipeActionsRow fullSwipe": "Allow a long or fast swipe to commit the outermost action directly.",
      "SwipeActionsRow children": "Required. Row content, at least 64 in height.",
      "SwipeActionsRow className": "Class name appended to this row.",
      "SwipeAction label / icon / onSelect": "Required. The revealed actions and the menu share the same actions; delete the item inside onSelect rather than building a separate menu.",
      "SwipeAction tone": "Fill of the revealed action. Pair a destructive action with a label that states its outcome.",
      "SwipeAction keepRow": "Snap back into place after the action instead of sliding away, for actions such as “mark as unread” that keep the item.",
    },
    a11y: [
      "The list is a ul with an aria-label and each row is an li; every row has a more-actions menu with the same name, so gestures are not the only entry point.",
      "Revealed action buttons are hidden from screen readers and removed from the Tab order; after a removal, focus moves to the adjacent row.",
      "Escape closes the open row; arrow keys move inside the menu and Enter or Space runs an action.",
    ],
  },
} satisfies ItemDocs;
