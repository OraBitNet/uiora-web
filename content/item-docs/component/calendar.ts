import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "当前选中的日期。",
    },
    {
      name: "onChange",
      description: "选择某一天时调用。",
    },
    {
      name: "month",
      description: "受控的可见月份。",
    },
    {
      name: "onMonthChange",
      description: "切换月份时返回新月份的第一天。",
    },
    {
      name: "minDate",
      description: "可选的最早日期。",
    },
    {
      name: "maxDate",
      description: "可选的最晚日期。",
    },
    {
      name: "disabledDates",
      description: "返回 true 即禁用该日期，例如周末。",
    },
    {
      name: "locale",
      description: "月份、星期与日期的本地化名称。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "showToday",
      description: "显示「今天」按钮，回到当月并在允许时选中今天。",
    },
  ],
  a11y: [
    "月历是 role=\"grid\"，周行为表头、日期为 gridcell，选中日期用 aria-selected，不可选日期用 aria-disabled 表达。",
    "方向键在日期之间移动，Home / End 到一周首尾，PageUp / PageDown 切换月份，Enter 或 Space 选择。",
    "切换月份后焦点落回同一天的单元格；没有对应日期时落到当月最后一天，不会把焦点丢回页面。",
    "showToday 按钮回到当月并在允许时选中今天；今天是独立标记，不依赖颜色区分。",
  ],
  en: {
    props: {
      value: "The currently selected date.",
      onChange: "Called when a day is selected.",
      month: "The controlled visible month.",
      onMonthChange: "Returns the first day of the new month when the month changes.",
      minDate: "The earliest selectable date.",
      maxDate: "The latest selectable date.",
      disabledDates: "Returning true disables that date, for example weekends.",
      locale: "Localized names for months, weekdays, and dates.",
      className: "Class name appended to the root element.",
      showToday: "Shows a “Today” button that returns to the current month and selects today when allowed.",
    },
    a11y: [
      "The month grid is role=\"grid\", weekday rows form the header, days are gridcell, the selected date uses aria-selected, and unavailable dates use aria-disabled.",
      "Arrow keys move between dates, Home / End go to the start or end of the week, PageUp / PageDown change months, and Enter or Space selects.",
      "After changing months, focus returns to the cell for the same day; if that date does not exist it lands on the last day of the month, so focus is never lost to the page.",
      "The showToday button returns to the current month and selects today when allowed; today has its own marker and does not rely on color alone.",
    ],
  },
} satisfies ItemDocs;
