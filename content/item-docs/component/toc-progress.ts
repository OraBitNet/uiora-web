import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "按文档顺序的标题，level 决定折线车道与标签缩进。",
    },
    {
      name: "scrollContainer",
      description: "滚动文章的元素；缺省取首个标题最近的滚动祖先，再退回页面。",
    },
    {
      name: "offset",
      description: "标题算作已到达的顶部判定线，通常是吸顶高度加余量。",
    },
    {
      name: "activeId",
      description: "受控的当前标题；缺省跟随阅读位置。",
    },
    {
      name: "onActiveChange",
      description: "标记到达新标题时回调。",
    },
    {
      name: "onNavigate",
      description: "选择标题时、文章滚动前回调，可用于更新 URL 哈希。",
    },
    {
      name: "readingTime",
      description: "全文阅读分钟数；缺省按容器词数估算。",
    },
    {
      name: "title",
      description: "列表上方的标题，同时是导航名称；传空字符串隐藏。",
    },
    {
      name: "showTimeLeft",
      description: "在标题旁显示剩余分钟，读完显示完成文案与勾选图标。",
    },
    {
      name: "formatTimeLeft",
      description: "剩余时间的文案格式，默认英文，可按界面语言覆盖。",
    },
    {
      name: "doneLabel",
      description: "全文读完后的文案。",
    },
    {
      name: "label",
      description: "title 为空时导航的可访问名称。",
    },
    {
      name: "className",
      description: "根节点上的类名；可用 --toc-accent 改描边与标记颜色。",
    },
    {
      name: "style",
      description: "根节点的内联样式。",
    },
  ],
  a11y: [
    "列表是带标题命名的 nav 地标加原生锚点，未水合也能直接跳转；当前标题带 aria-current=\"location\"。",
    "已读、当前与未读标题在文字对比度上不同，颜色不是唯一线索。",
    "选择标题后目标标题补 tabindex=\"-1\" 并以 preventScroll 聚焦，键盘与读屏器落在文章滚动到的位置。",
    "折线、填充与标记是同一个隐藏 SVG；剩余阅读时间只是标题旁的文字，不会每次变化都播报。",
  ],
  en: {
    props: {
      items: "Headings in document order; level decides the polyline lane and the label indent.",
      scrollContainer: "Element that scrolls the article; by default it takes the closest scroll ancestor of the first heading, falling back to the page.",
      offset: "Top threshold in pixels at which a heading counts as reached, usually the sticky height plus some margin.",
      activeId: "Controlled current heading; by default it follows the reading position.",
      onActiveChange: "Called when a new heading is marked as reached.",
      onNavigate: "Called when a heading is selected, before the article scrolls; useful for updating the URL hash.",
      readingTime: "Reading minutes for the whole article; estimated from the container word count by default.",
      title: "Title above the list, which is also the navigation name; pass an empty string to hide it.",
      showTimeLeft: "Shows the remaining minutes next to the title, then the finished copy and a check icon once done.",
      formatTimeLeft: "Copy format for the remaining time, English by default, overridable for the interface language.",
      doneLabel: "Copy shown once the whole article has been read.",
      label: "Accessible name of the navigation when title is empty.",
      className: "Class name applied to the root node; use --toc-accent to change the stroke and marker color.",
      style: "Inline style for the root node.",
    },
    a11y: [
      "The list is a nav landmark named by its title plus native anchors, so navigation still works before hydration; the current heading carries aria-current=\"location\".",
      "Read, current and unread headings differ in text contrast, so color is not the only cue.",
      "After a heading is selected, the target heading receives tabindex=\"-1\" and is focused with preventScroll, so keyboard focus and screen readers land where the article scrolled to.",
      "The polyline, fill and marker are a single hidden SVG; the remaining reading time is only text next to the title and is not announced on every change.",
    ],
  },
} satisfies ItemDocs;
