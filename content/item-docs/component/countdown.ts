import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "target",
      description: "目标时刻。数字为 epoch 毫秒；带 Z 或偏移的 ISO 字符串精确；无偏移的字符串按 timeZone 解释，结果不依赖访客本地时区。",
    },
    {
      name: "timeZone",
      description: "无偏移目标字符串的 IANA 时区，如「America/Los_Angeles」，跨夏令时按目标日期换算。",
    },
    {
      name: "units",
      description: "显示的单元，从大到小；最大单元吸收余量，因此省略 days 时小时可超过 24。",
    },
    {
      name: "variant",
      description: "大号数字带单位标签，或用于横幅与表格的单行紧凑形态。",
    },
    {
      name: "completeLabel",
      description: "倒计时归零后数字变形为的内容。",
    },
    {
      name: "onComplete",
      description: "挂载期间到达零点时触发一次，标签页隐藏时也准时。",
    },
    {
      name: "label",
      description: "可访问名称，例如「Keynote starts in」。",
    },
    {
      name: "clock",
      description: "时钟源（epoch 毫秒），可传入服务端同步时间以校正设备时间。",
    },
    {
      name: "className / ref",
      description: "外部类名与根元素 ref。",
      type: "string / Ref<HTMLDivElement>",
    },
  ],
  a11y: [
    "倒计时以 role=\"timer\" 带 label 暴露，数字本身 aria-hidden，避免读屏器逐秒刷屏。",
    "归零后 completeLabel 以可读文本替换数字；逐位滚动是纯动效，不影响语义。",
    "无偏移的目标字符串按 timeZone 换算，不依赖访客本地时区，避免跨时区误读。",
    "reduced motion 下数字直接替换，不做逐位翻转。",
  ],
  en: {
    props: {
      target: "Target moment. A number is epoch milliseconds; an ISO string with Z or an offset is precise; a string without an offset is interpreted according to timeZone, so the result does not depend on the visitor's local time zone.",
      timeZone: "IANA time zone for a target string without an offset, such as “America/Los_Angeles”, converted across daylight saving time according to the target date.",
      units: "Units to display, from largest to smallest; the largest unit absorbs the remainder, so hours can exceed 24 when days are omitted.",
      variant: "Large digits with unit labels, or a single-line compact form for banners and tables.",
      completeLabel: "Content the digits morph into after the countdown reaches zero.",
      onComplete: "Fires once when zero is reached while mounted, on time even when the tab is hidden.",
      label: "Accessible name, for example “Keynote starts in”.",
      clock: "Clock source (epoch milliseconds); pass a server-synced time to correct the device clock.",
      "className / ref": "External class name and root element ref.",
    },
    a11y: [
      "The countdown is exposed with role=\"timer\" and a label, while the digits themselves are aria-hidden so screen readers do not spam every second.",
      "After zero, completeLabel replaces the digits as readable text; the digit-by-digit rolling is pure motion and does not affect semantics.",
      "Target strings without an offset are converted per timeZone, not depending on the visitor's local time zone, avoiding misreads across time zones.",
      "Under reduced motion, digits are replaced directly without digit-by-digit flipping.",
    ],
  },
} satisfies ItemDocs;
