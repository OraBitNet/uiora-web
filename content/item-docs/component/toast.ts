import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "主文案；变化时旧标题淡出、新标题淡入并弹性调整卡片高度。",
    },
    {
      name: "description",
      description: "可选的补充说明，位于标题下方，同样参与高度过渡。",
    },
    {
      name: "open",
      description: "受控显隐；关闭时向下淡出，也可向左或向右拖甩关闭。",
    },
    {
      name: "onOpenChange",
      description: "关闭回调。只有在传入此回调时才启动 duration 自动关闭计时；用户拖甩或点关闭时立即调用。",
    },
    {
      name: "duration",
      description: "自动关闭前的毫秒数；小于等于 0 时关闭自动计时，只能手动关闭。",
    },
  ],
  a11y: [
    "卡片是 role=\"status\" 加 aria-live=\"polite\"，标题与说明变化时只播报当前内容，退出副本对读屏器隐藏。",
    "关闭按钮有名称；向左或向右拖甩都能关闭，触屏与指针操作一致。",
    "只有传入 onOpenChange 才自动计时，且计时在悬停、聚焦或标签页隐藏时暂停；键盘用户不会被自动关闭打断。",
    "reduced motion 下取消升起、拖甩与高度弹性，只保留淡入淡出。",
  ],
  en: {
    props: {
      title: "Main copy; on change the old title fades out and the new one fades in with a spring height change.",
      description: "Optional supporting copy below the title, also part of the height transition.",
      open: "Controlled visibility; closing fades it downward, and it can also be swiped away left or right.",
      onOpenChange: "Close callback. The duration auto-close timer only starts when this callback is passed; it is called immediately on a swipe or a close click.",
      duration: "Milliseconds before auto close; zero or less turns the timer off so the toast closes only manually.",
    },
    a11y: [
      "The card is role=\"status\" with aria-live=\"polite\"; title and description changes announce only the current content, and the exiting copy is hidden from screen readers.",
      "The close button has a name; swiping left or right also closes it, with the same behavior for touch and pointer.",
      "Auto-close only runs when onOpenChange is passed, and the timer pauses on hover, focus or a hidden tab, so keyboard users are not interrupted by it.",
      "Under reduced motion the rise, swipe and spring height are dropped, leaving only fades.",
    ],
  },
} satisfies ItemDocs;
