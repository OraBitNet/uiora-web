import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "可拖动的项，每项含 id、title 与可选的 detail 副标题；顺序由这份数组决定。",
    },
    {
      name: "onReorder",
      description: "重排结果，用来把新顺序写回自己的状态。",
    },
    {
      name: "label",
      description: "列表组的可访问名称。",
    },
  ],
  a11y: [
    "列表组以 label 命名（默认「Reorder items」），每项由文本与一个拖动手柄组成，手柄名称读出标题、当前位置与总数，并提示使用方向键。",
    "键盘在手柄上按上下方向键一次移动一位，重排后焦点留在被移动项的手柄上，拖动与键盘两条路径都能连续操作。",
    "位置序号对读屏只读一次完整数字，滚动中的可视数字 aria-hidden，避免位置变化被重复播报。",
    "reduced motion 下抬起缩放、序号滚动与落位回弹都取消，行仍跟随指针但直接落到槽位。",
  ],
  en: {
    props: {
      items: "Draggable items; each item has id, title and an optional detail subtitle; order is determined by this array.",
      onReorder: "The reorder result, used to write the new order back to your own state.",
      label: "Accessible name for the list group.",
    },
    a11y: [
      "The list group is named by label (default “Reorder items”); each item consists of text and a drag handle, and the handle's name reads the title, current position and total, hinting to use the arrow keys.",
      "On the handle, the up/down arrows move one position at a time, focus stays on the moved item's handle after reordering, and both dragging and keyboard paths support continuous operation.",
      "The position number is read by screen readers as one complete number, the visual digits while rolling are aria-hidden, avoiding repeated announcements of position changes.",
      "Under reduced motion, lift scaling, number rolling and settle bounce are removed; rows still follow the pointer but drop directly into the slot.",
    ],
  },
} satisfies ItemDocs;
