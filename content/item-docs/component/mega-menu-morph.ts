import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "页头分区，按顺序排列；带 groups 或 feature 的分区打开菜单，否则是普通链接。",
    },
    {
      name: "brand",
      description: "页头起始的标记与名称。",
    },
    {
      name: "actions",
      description: "末端动作，variant 为 primary 或 quiet；折叠时 primary 留在栏内。",
    },
    {
      name: "value",
      description: "受控的展开项，null 表示全部收起。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始展开项。",
    },
    {
      name: "onValueChange",
      description: "悬停、点击、键盘、Escape、焦点离开或外部按下导致展开与关闭时回调。",
    },
    {
      name: "current",
      description: "当前页所在分区；触发项显示短强调线，普通链接带 aria-current=\"page\"。",
    },
    {
      name: "openDelay",
      description: "指针在触发项上停留多久后首次展开，单位毫秒。",
    },
    {
      name: "closeDelay",
      description: "指针离开页头与菜单后的宽限时间，单位毫秒。",
    },
    {
      name: "collapseBelow",
      description: "折叠阈值；auto 按整行自然宽度测量，放不下时折叠为手风琴面板。",
    },
    {
      name: "showSafeArea",
      description: "绘制从指针到菜单顶部两角的安全三角，便于调试悬停行为。",
    },
    {
      name: "onNavigate",
      description: "每个目的地统一回调；设置后阻止默认跳转，菜单与面板仍会关闭。",
    },
    {
      name: "label",
      description: "导航地标的可访问名称。",
    },
    {
      name: "className",
      description: "根节点上的类名。",
    },
    {
      name: "style",
      description: "根节点的内联样式；可用 --mm-bar-h 改栏高、--mm-sheet-max 限制折叠面板高度。",
    },
  ],
  a11y: [
    "页头是带 label 的 nav 地标；展开菜单的触发项是 button，带 aria-expanded 与 aria-controls，普通分区是链接并在当前分区带 aria-current=\"page\"。",
    "菜单采用披露式导航而不是 role=\"menu\"：链接保持链接，Tab 从触发项进入菜单，焦点离开页头时关闭。",
    "测量副本、跟随指针的高亮条、插入符、页脚带与安全三角层都对辅助技术隐藏，测量副本同时 inert。",
    "折叠态使用带 aria-expanded 与 aria-controls 的菜单按钮，名称随状态在「打开菜单」「关闭菜单」之间切换；面板内的分区是手风琴按钮，控制带标签的区域。",
    "当前分区同时有 aria-current 或名称层面的标记，不只靠强调线；指针焦点不画环，键盘焦点使用统一焦点环。",
  ],
  en: {
    props: {
      items: "Header sections in order; sections with groups or feature open a menu, all others are plain links.",
      brand: "Mark and name at the start of the header.",
      actions: "Trailing actions, with variant primary or quiet; primary stays in the bar when collapsed.",
      value: "Controlled open item, where null means everything is collapsed.",
      defaultValue: "Initial open item when uncontrolled.",
      onValueChange: "Called when hover, click, keyboard, Escape, focus leaving or an outside press opens or closes a menu.",
      current: "Section the current page belongs to; its trigger shows a short accent line, and plain links carry aria-current=\"page\".",
      openDelay: "How long the pointer rests on a trigger before the menu opens for the first time, in milliseconds.",
      closeDelay: "Grace period after the pointer leaves the header and menu, in milliseconds.",
      collapseBelow: "Collapse threshold; auto measures the natural width of the whole row and collapses to an accordion panel when it does not fit.",
      showSafeArea: "Draws the safety triangle from the pointer to the two top corners of the menu, for debugging hover behavior.",
      onNavigate: "Single callback for every destination; when set it prevents the default navigation, and the menu and panel still close.",
      label: "Accessible name of the navigation landmark.",
      className: "Class name applied to the root node.",
      style: "Inline style for the root node; use --mm-bar-h to change the bar height and --mm-sheet-max to limit the collapsed panel height.",
    },
    a11y: [
      "The header is a nav landmark with a label; triggers of menus are buttons with aria-expanded and aria-controls, plain sections are links, and the current section carries aria-current=\"page\".",
      "The menu uses disclosure navigation rather than role=\"menu\": links stay links, Tab moves from the trigger into the menu, and the menu closes when focus leaves the header.",
      "The measurement copy, the highlight bar that follows the pointer, the caret, the footer band and the safety triangle layer are hidden from assistive technology, and the measurement copy is also inert.",
      "The collapsed state uses a menu button with aria-expanded and aria-controls whose name switches between “Open menu” and “Close menu”; sections inside the panel are accordion buttons that control labeled regions.",
      "The current section is marked with aria-current or at the name level, not by the accent line alone; pointer focus draws no ring, and keyboard focus uses the shared focus ring.",
    ],
  },
} satisfies ItemDocs;
