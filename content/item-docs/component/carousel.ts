import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "轮播的可访问名称，例如「From the studio」。",
    },
    {
      name: "children",
      description: "每个子节点就是一页。",
    },
    {
      name: "index",
      description: "受控的当前页，与 onIndexChange 配对使用。",
    },
    {
      name: "defaultIndex",
      description: "非受控初始页。",
    },
    {
      name: "onIndexChange",
      description: "当前页变化时回调。",
    },
    {
      name: "slideSize",
      description: "单页宽度，写成 CSS 长度；用 cqw 表示占轮播宽度的比例。",
    },
    {
      name: "slideLabel",
      description: "每页与其指示点的可读名称。",
    },
    {
      name: "interval",
      description: "每页停留的毫秒数；提供后出现播放控件，悬停、聚焦与拖动时暂停，reduced motion 下不可用。",
    },
    {
      name: "autoplay",
      description: "挂载后立即开始轮播；默认关闭，让动效从阅读者开始。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "根节点是带 aria-roledescription=\"carousel\" 与 label 的 section；视口是 role=\"group\"、名称为 Slides 的可聚焦区域，左右方向键切换，Home 与 End 跳首尾。",
    "每张幻灯片是 role=\"tabpanel\"、aria-roledescription=\"slide\"，非当前项设为 inert；指示器是 tablist 里的 tab，aria-selected 标记当前项、roving tabindex 只保留一个停点，并 aria-controls 指向对应面板。",
    "切换后由 aria-live=\"polite\" 区域播报「2 of 5」；播放按钮名称在 Pause slide rotation 与 Start slide rotation 之间切换，前后按钮用 aria-disabled 表达边界。",
    "自动轮播在悬停、焦点进入、拖拽、离开视口或标签页隐藏时暂停；reduced motion 下不启动自动轮播，也不渲染播放控件。",
    "幻灯片内容由使用方提供可读文本，组件不复制内容；拖拽与缩放只是视觉提示，状态变化全部由播报与 aria-selected 表达。",
  ],
  en: {
    props: {
      label: "Accessible name for the carousel, for example “From the studio”.",
      children: "Each child is one slide.",
      index: "Controlled current slide, used together with onIndexChange.",
      defaultIndex: "Initial slide when uncontrolled.",
      onIndexChange: "Called when the current slide changes.",
      slideSize: "Width of one slide as a CSS length; cqw expresses it as a share of the carousel width.",
      slideLabel: "Readable name for each slide and its indicator.",
      interval: "Milliseconds each slide stays; providing it shows the playback controls, pauses on hover, focus, and drag, and is unavailable under reduced motion.",
      autoplay: "Starts rotating on mount; off by default so motion begins with the reader.",
      className: "Class name appended to the root element.",
    },
    a11y: [
      "The root is a section with aria-roledescription=\"carousel\" and the label; the viewport is a focusable role=\"group\" named Slides, Left and Right arrows move between slides, and Home and End jump to the first or last.",
      "Each slide is role=\"tabpanel\" with aria-roledescription=\"slide\", and non-current slides are inert; indicators are tabs in a tablist where aria-selected marks the current one, roving tabindex keeps a single Tab stop, and aria-controls points at the matching panel.",
      "After a change, an aria-live=\"polite\" region announces “2 of 5”; the play button name toggles between Pause slide rotation and Start slide rotation, and the previous and next buttons use aria-disabled at the boundaries.",
      "Autoplay pauses on hover, focus entering, dragging, leaving the viewport, or the tab being hidden; under reduced motion autoplay does not start and the playback controls are not rendered.",
      "Readable text inside slides comes from the consumer and the component does not duplicate it; drag and zoom are only visual cues, and every state change is expressed through announcements and aria-selected.",
    ],
  },
} satisfies ItemDocs;
