import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "events",
      description: "活动条目，可乱序传入，最新一条排在最前。每项含 id、at（ISO 字符串或毫秒）、title，可选的 actor、meta、detail、avatar、icon 与 tone。",
    },
    {
      name: "now",
      description: "计算相对时间与「今天」分组的参考时刻，单位毫秒；传入走动的时钟即可让标签保持新鲜。",
    },
    {
      name: "label",
      description: "整个活动流的可访问名称。",
    },
    {
      name: "timeZone",
      description: "分组与时钟时间使用的时区；默认固定，保证服务端与客户端一致。",
    },
    {
      name: "locale",
      description: "日期与时间标签使用的语言区域。",
    },
    {
      name: "maxHeight",
      description: "滚动区高度；不传时整条流随页面展开，并按页面滚动逐行揭示。",
    },
    {
      name: "scrollToNew",
      description: "新条目到达且列表已向下滚动时，滚回顶部并播报这条更新。",
    },
    {
      name: "defaultExpanded",
      description: "初始展开的条目 id；带 detail 的行才可展开。",
    },
    {
      name: "headingLevel",
      description: "日期标签使用的标题层级，按页面大纲选择。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "根节点是带 label 的 role=\"region\"；每个日期分组用 role=\"heading\" 与 headingLevel 指定的层级，读屏可以按标题在日期之间跳转。",
    "只有带 detail 的行是按钮，带 aria-expanded 与 aria-controls；上、下方向键在行按钮之间移动，Home 与 End 跳首尾，Enter 或空格展开详情。",
    "时间按 timeZone 与 locale 格式化后一次读出，悬停或滚动的中间数字 aria-hidden；新增事件的标题写入 role=\"status\"，以「New update:」开头播报。",
    "maxHeight 时滚动区不额外占用 Tab 停点，键盘焦点直接落在行按钮上，新事件到达后滚动到最新一条。",
    "标记、连线与展开箭头都是装饰层；reduced motion 下新增行的滑入、连线绘制与数字滚动即时完成。",
  ],
  en: {
    props: {
      events: "Activity entries, which may be passed out of order; the newest comes first. Each item has id, at (ISO string or milliseconds), title, and optional actor, meta, detail, avatar, icon and tone.",
      now: "Reference time in milliseconds for relative times and the “Today” grouping; pass a ticking clock to keep labels fresh.",
      label: "Accessible name of the whole activity stream.",
      timeZone: "Time zone used for grouping and clock times; fixed by default so the server and the client agree.",
      locale: "Locale used for date and time labels.",
      maxHeight: "Height of the scroll area; when omitted the whole stream expands with the page and reveals row by row as the page scrolls.",
      scrollToNew: "When a new event arrives and the list has been scrolled down, scroll back to the top and announce the update.",
      defaultExpanded: "Ids of items expanded initially; only rows with detail can expand.",
      headingLevel: "Heading level used for date labels; pick it to match the page outline.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The root is a role=\"region\" with label; each date group is a role=\"heading\" at the level given by headingLevel, so screen readers can jump between dates by heading.",
      "Only rows with detail are buttons, with aria-expanded and aria-controls; the up and down arrow keys move between row buttons, Home and End jump to the ends, and Enter or Space expands the detail.",
      "Times are formatted with timeZone and locale and read out in one go, while the intermediate digits during hover or scrolling are aria-hidden; the title of a new event is written to role=\"status\" and announced starting with “New update:”.",
      "With maxHeight the scroll area adds no extra Tab stop and keyboard focus lands directly on the row buttons; when a new event arrives it scrolls to the latest one.",
      "Markers, connector lines and the expand chevron are decorative layers; under reduced motion the slide-in of new rows, the line drawing and the rolling digits complete instantly.",
    ],
  },
} satisfies ItemDocs;
