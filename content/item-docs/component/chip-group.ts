import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "options",
      description: "按顺序排列的 chip 选项。",
    },
    {
      name: "value",
      description: "受控的已选值。",
    },
    {
      name: "onValueChange",
      description: "选择变化时调用，结果按选项顺序排列。",
    },
    {
      name: "label",
      description: "分组的可访问名称，例如「主题」。",
    },
    {
      name: "multiple",
      description: "允许同时选中多个；单选模式下仍可取消当前选中。",
    },
    {
      name: "maxVisible",
      description: "折叠前显示的 chip 数量；已选中的 chip 始终保留在可见区。",
    },
    {
      name: "className",
      description: "追加在分组上的类名。",
    },
  ],
  a11y: [
    "分组是 role=\"group\" 并带 aria-label，每个 chip 是原生 button，用 aria-pressed 表达选中。",
    "roving tabindex 让 Tab 只落在组内一个 chip 上，方向键与 Home / End 在 chip 之间移动。",
    "折叠用的「+N more」chip 用 aria-expanded 表达展开状态，展开后继续沿用同一套方向键。",
    "勾选图标与装饰层对读屏器隐藏，选中态同时由 aria-pressed 与形状表达，不只依赖颜色。",
  ],
  en: {
    props: {
      options: "Chip options in order.",
      value: "Controlled selected values.",
      onValueChange: "Called when the selection changes; results are ordered by option order.",
      label: "Accessible name of the group, such as “Theme”.",
      multiple: "Allows selecting multiple at once; in single-select mode the current selection can still be cleared.",
      maxVisible: "Number of chips shown before collapsing; selected chips always remain visible.",
      className: "Class name appended to the group.",
    },
    a11y: [
      "The group is role=\"group\" with an aria-label; each chip is a native button expressing selection with aria-pressed.",
      "A roving tabindex makes Tab land on only one chip in the group; the arrow keys and Home / End move between chips.",
      "The “+N more” chip used for collapsing expresses its expanded state with aria-expanded; once expanded, the same arrow-key behavior continues.",
      "The check icon and decorative layers are hidden from screen readers; the selected state is conveyed by both aria-pressed and shape, not by color alone.",
    ],
  },
} satisfies ItemDocs;
