import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "messages",
      description: "公告数组：{ id, message, action?, countdown? }。action 渲染为链接或按钮；countdown 为 { to, label? }，到点触发 onCountdownEnd。",
    },
    {
      name: "id",
      description: "记住关闭状态所用的键，写入 localStorage；换 id 即可向所有人重新展示。可用 clearAnnouncementDismissal 清除。",
    },
    {
      name: "open / defaultOpen / onOpenChange",
      description: "受控或非受控显隐；关闭时高度平滑折叠，下方页面随之上移。",
      type: "boolean / boolean / (open: boolean) => void",
      defaultNote: "true",
    },
    {
      name: "index / defaultIndex / onIndexChange",
      description: "当前消息下标；上一条从上方进入，下一条从下方进入，方向与切换方向一致。",
      type: "number / number / (index: number) => void",
      defaultNote: "0",
    },
    {
      name: "interval / autoPlay",
      description: "每条停留的毫秒数与是否自动轮播；悬停、聚焦、标签页隐藏时暂停，减弱动效时默认停止轮播。",
      type: "number / boolean",
      defaultNote: "6000 / true",
    },
    {
      name: "controls / dismissible",
      description: "多条消息时显示上一条、下一条与暂停环；dismissible 控制关闭按钮。",
      type: "boolean / boolean",
      defaultNote: "false / true",
    },
    {
      name: "tone",
      description: "中性表面或反色表面；反色适合压在图片或深色页头上。",
    },
    {
      name: "onAction / onCountdownEnd",
      description: "点击行动号召与倒计时归零时回调。",
      type: "(announcement: Announcement) => void / (announcement: Announcement) => void",
    },
    {
      name: "label",
      description: "区域的可访问名称。",
    },
  ],
  a11y: [
    "整条是带名称的 region；关闭按钮、上一条、下一条与暂停按钮都有可访问名称和键盘焦点样式。",
    "多条消息时每次只保留一条在可访问树中，其余 inert；当前项带 aria-roledescription=\"slide\" 与「第 N 条，共 M 条」的名称。",
    "倒计时是 role=\"timer\" 且 aria-live=\"off\"，只在名称中给出天、小时与分钟，避免每秒播报；数字变化对读屏器隐藏。",
    "悬停、聚焦或标签页隐藏时暂停轮播与倒计时；reduced motion 下默认停止轮播并取消位移与模糊。",
  ],
  en: {
    props: {
      messages: "Announcement array: { id, message, action?, countdown? }. action renders as a link or button; countdown is { to, label? } and triggers onCountdownEnd when it reaches zero.",
      id: "Key used to remember the dismissed state, written to localStorage; changing the id shows it to everyone again. Use clearAnnouncementDismissal to clear it.",
      "open / defaultOpen / onOpenChange": "Controlled or uncontrolled visibility; when closed the height collapses smoothly and the page below moves up.",
      "index / defaultIndex / onIndexChange": "Current message index; the previous message enters from above and the next from below, matching the direction of the switch.",
      "interval / autoPlay": "Milliseconds each message stays and whether it rotates automatically; paused on hover, focus or a hidden tab, and rotation stops by default under reduced motion.",
      "controls / dismissible": "Shows previous, next and a pause ring when there are several messages; dismissible controls the close button.",
      tone: "Neutral surface or inverted surface; inverted suits sitting over images or a dark page header.",
      "onAction / onCountdownEnd": "Called when the call to action is clicked and when the countdown reaches zero.",
      label: "Accessible name of the region.",
    },
    a11y: [
      "The whole bar is a named region; the close, previous, next and pause buttons all have accessible names and keyboard focus styles.",
      "With several messages only one is kept in the accessible tree at a time and the rest are inert; the current one has aria-roledescription=\"slide\" and a name of “Item N of M”.",
      "The countdown is role=\"timer\" with aria-live=\"off\" and only gives days, hours and minutes in its name to avoid announcing every second; digit changes are hidden from screen readers.",
      "Hover, focus or a hidden tab pauses rotation and the countdown; under reduced motion rotation stops by default and translation and blur are dropped.",
    ],
  },
} satisfies ItemDocs;
