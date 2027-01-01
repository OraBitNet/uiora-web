import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，同时命名图标按钮、输入框与结果列表，例如“搜索项目与文档”。",
    },
    {
      name: "items",
      description: "必填，可搜索条目：{ id, title, meta?, group?, icon?, keywords? }。按标题与关键词在本地过滤。",
    },
    {
      name: "suggestions",
      description: "尚未输入时展示的建议，例如最近访问。",
    },
    {
      name: "suggestionsLabel",
      description: "建议分组的标题。",
    },
    {
      name: "placeholder",
      description: "输入框占位文案，默认使用 label。",
    },
    {
      name: "onSelect",
      description: "选中结果时调用，随后搜索框收回图标。",
    },
    {
      name: "onExpandedChange",
      description: "展开与收回时调用。",
    },
    {
      name: "expandedWidth",
      description: "展开后的最大宽度，不会超过容器。",
    },
    {
      name: "maxResults",
      description: "最多展示的结果数量。",
    },
    {
      name: "anchor",
      description: "图标停靠的位置，输入框向另一侧生长；居中时两侧同时展开。",
    },
    {
      name: "emptyHint",
      description: "无结果时的提示文案。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "输入框是 role=\"combobox\"，带 aria-expanded、aria-controls、aria-autocomplete=\"list\" 与 aria-activedescendant。",
    "结果列表是 role=\"listbox\"，条目为 role=\"option\"，分组带可读标题；结果数与空状态通过礼貌播报区域播报。",
    "方向键在结果之间循环，Enter 选中，Escape 收回图标；收回后输入框不进入 Tab 顺序。",
    "图标按钮带可读名称，名称同时说明搜索范围。",
  ],
  en: {
    props: {
      label: "Required. Names the icon button, the input, and the results list, e.g. “Search projects and docs”.",
      items: "Required. The searchable items: { id, title, meta?, group?, icon?, keywords? }. Filtered locally by title and keywords.",
      suggestions: "Suggestions shown before any input, such as recently visited items.",
      suggestionsLabel: "The heading for the suggestions group.",
      placeholder: "The input placeholder; defaults to label.",
      onSelect: "Called when a result is selected; the search box then collapses back to the icon.",
      onExpandedChange: "Called when expanding and collapsing.",
      expandedWidth: "Maximum width when expanded; never exceeds the container.",
      maxResults: "Maximum number of results to show.",
      anchor: "Where the icon docks; the input grows toward the opposite side, and when centered it expands on both sides.",
      emptyHint: "The message shown when there are no results.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The input is role=\"combobox\", with aria-expanded, aria-controls, aria-autocomplete=\"list\", and aria-activedescendant.",
      "The results list is role=\"listbox\" with role=\"option\" items and readable group headings; the result count and empty state are announced through a polite live region.",
      "Arrow keys cycle through the results, Enter selects, and Escape collapses back to the icon; once collapsed, the input is removed from the Tab order.",
      "The icon button has a readable name that also describes the search scope.",
    ],
  },
} satisfies ItemDocs;
