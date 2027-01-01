import type { ItemDocs } from "../types";

export default {
  a11y: [
    "根区域是带名称的搜索 region，搜索框是 combobox 并关联建议 listbox；建议用 option 表达，支持方向键与 Enter。",
    "结果列表是 listbox，每条结果是 option，aria-activedescendant 跟随当前项；加载状态通过 aria-busy 与 polite 状态播报。",
    "筛选栏是带名称的 aside，类型与团队使用原生 checkbox，日期范围两端是带 aria-valuetext 的 range 滑块；窄屏筛选是模态 dialog。",
    "J/K 与方向键、Home/End、Enter/Space 可完成结果导航与打开；reduced motion 下骨架动画、游标滑动与面板切换即时完成。",
  ],
  en: {
    a11y: [
      "The root is a named search region; the search field is a combobox linked to a suggestion listbox, where suggestions are options and support arrow keys plus Enter.",
      "The result list is a listbox and each result is an option; aria-activedescendant follows the current row, and loading is exposed through aria-busy and a polite status.",
      "The filter sidebar is a named aside; types and teams use native checkboxes, both ends of the date range are range inputs with aria-valuetext, and narrow screens present filters in a modal dialog.",
      "J/K, arrow keys, Home/End, and Enter/Space navigate and open results; under reduced motion skeleton shimmer, cursor sliding, and panel switches complete instantly.",
    ],
  },
} satisfies ItemDocs;
