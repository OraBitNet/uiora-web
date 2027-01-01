import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "onSelect",
      description: "点击、Enter 或 Space 选择时调用；selection 含 emoji、base、name 与 skinTone，可用 event.shiftKey 保持弹层打开。",
    },
    {
      name: "skinTone",
      description: "受控肤色：0 为默认黄色，1 到 5 由浅到深。",
    },
    {
      name: "defaultSkinTone",
      description: "尚未存储任何选择时的肤色。",
    },
    {
      name: "onSkinToneChange",
      description: "在肤色菜单中选择时调用。",
    },
    {
      name: "storageKey",
      description: "最近使用与肤色的 localStorage 键；传 null 仅保留在内存中。",
    },
    {
      name: "recentLimit",
      description: "保留的最近使用表情数量。",
    },
    {
      name: "defaultRecent",
      description: "尚未选择过时显示在 Popular 下的默认项。",
      defaultNote: "18 个常用表情",
    },
    {
      name: "columns",
      description: "每行表情数量，默认按宽度铺满 36px 单元格且不少于 6 列。",
    },
    {
      name: "autoFocus",
      description: "挂载时聚焦搜索框。",
    },
    {
      name: "searchPlaceholder",
      description: "搜索框占位文本。",
    },
    {
      name: "label",
      description: "选择器分组的可访问名称。",
    },
    {
      name: "className",
      description: "根节点上的类名，可通过 --emoji-picker-width / --emoji-picker-height 改变尺寸。",
    },
    {
      name: "style",
      description: "根节点的内联样式。",
    },
  ],
  a11y: [
    "网格是 role=\"grid\"，行与 gridcell 以表情名命名，分类标题是 columnheader，并带 aria-rowcount 与 aria-rowindex。",
    "搜索时 aria-activedescendant 挂在输入框，网格聚焦时挂在网格；活跃行始终渲染，指向的元素一定存在。",
    "结果数量与「没有匹配」经 role=\"status\" 礼貌播报；分类栏是单 Tab 停点的 toolbar，当前分类用 aria-current 标记。",
    "肤色按钮用 aria-expanded 打开 radiogroup，六档肤色都有名称；Escape 只有在真正关闭肤色菜单或清空搜索时才拦截，避免误关外层弹层。",
    "预览行对读屏器隐藏，表情名称已经由网格单元格提供，不会重复播报。",
  ],
  en: {
    props: {
      onSelect: "Called when an emoji is chosen by click, Enter, or Space; selection contains emoji, base, name, and skinTone, and event.shiftKey keeps the popover open.",
      skinTone: "Controlled skin tone: 0 is the default yellow, and 1 to 5 run from light to dark.",
      defaultSkinTone: "Skin tone used before any selection is stored.",
      onSkinToneChange: "Called when a tone is chosen from the skin tone menu.",
      storageKey: "localStorage key for recent emoji and skin tone; pass null to keep them in memory only.",
      recentLimit: "Number of recently used emoji to keep.",
      defaultRecent: "Default items shown under Popular before anything has been chosen.",
      columns: "Emoji per row; by default cells fill 36px across the width with at least 6 columns.",
      autoFocus: "Focuses the search field on mount.",
      searchPlaceholder: "Placeholder text for the search field.",
      label: "Accessible name for the picker group.",
      className: "Class name on the root element; use --emoji-picker-width / --emoji-picker-height to change the size.",
      style: "Inline styles for the root element.",
    },
    a11y: [
      "The grid is role=\"grid\", rows and gridcell are named by the emoji name, category headings are columnheader, and aria-rowcount and aria-rowindex are set.",
      "While searching, aria-activedescendant sits on the input; when the grid is focused it sits on the grid. The active row is always rendered, so the referenced element always exists.",
      "The result count and the “No matches” message are announced politely through role=\"status\"; the category bar is a toolbar with a single Tab stop, and the current category is marked with aria-current.",
      "The skin tone button opens a radiogroup with aria-expanded, and all six tones have names; Escape is only intercepted when it truly closes the skin tone menu or clears the search, so outer popovers are not closed by mistake.",
      "The preview row is hidden from screen readers; the emoji name is already provided by the grid cells, so it is not announced twice.",
    ],
  },
} satisfies ItemDocs;
