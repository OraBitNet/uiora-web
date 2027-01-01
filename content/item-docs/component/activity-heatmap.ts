import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "days",
      description: "按日期从旧到新的记录 { date: 'YYYY-MM-DD', count }；缺失的日期按零处理。",
    },
    {
      name: "label",
      description: "网格的可访问名称，例如「贡献」。",
    },
    {
      name: "period",
      description: "显示在总量上方的时间范围，例如 2025 或近 12 个月。",
    },
    {
      name: "unit",
      description: "单次与多次计数的名词。",
      defaultNote: "{ one: \"次贡献\", other: \"次贡献\" }",
    },
    {
      name: "thresholds",
      description: "1 至 3 级的计数上界；缺省取最繁忙日期的四分位。",
    },
    {
      name: "weekStartsOn",
      description: "每周起始日：0 为周日，1 为周一。",
    },
    {
      name: "selectedDate",
      description: "受控的选中日期。",
    },
    {
      name: "onSelectDate",
      description: "选中日期变化时回调。",
    },
    {
      name: "actions",
      description: "标题行右侧的附加操作。",
    },
    {
      name: "locale",
      description: "日期与数字格式化的 locale；默认固定，保证服务端与客户端一致。",
    },
    {
      name: "className",
      description: "追加在根 figure 上的类名。",
    },
  ],
  a11y: [
    "figure 以 label 命名，网格为 role=\"grid\" 并带「活动热力图」的 roledescription 与隐藏键盘说明。",
    "每个有效格是 gridcell，aria-label 读出日期与次数，aria-selected 标记选中，roving tabindex 只保留一个 Tab 停点。",
    "左右方向键按周移动，上下按天，Home 与 End 跳最早或最晚，Enter 或空格选中，Escape 隐藏气泡。",
    "等级图例按钮带 aria-pressed 与「仅高亮 n 级」名称，隐藏文本说明每级计数区间，不只靠色深区分。",
    "live 区域播报当前格或总览；reduced motion 下格子淡入与气泡出现即时完成。",
  ],
  en: {
    props: {
      days: "Records ordered from oldest to newest { date: 'YYYY-MM-DD', count }; missing dates are treated as zero.",
      label: "Accessible name for the grid, such as “Contributions”.",
      period: "Time range shown above the total, such as 2025 or the last 12 months.",
      unit: "Noun used for singular and plural counts.",
      thresholds: "Upper count bounds for levels 1 to 3; defaults to quartiles of the busiest day.",
      weekStartsOn: "First day of the week: 0 for Sunday, 1 for Monday.",
      selectedDate: "Controlled selected date.",
      onSelectDate: "Called when the selected date changes.",
      actions: "Extra actions on the right side of the title row.",
      locale: "Locale for date and number formatting; fixed by default so server and client match.",
      className: "Class name appended to the root figure.",
    },
    a11y: [
      "The figure is named by label; the grid is role=\"grid\" with an “activity heatmap” roledescription and hidden keyboard help.",
      "Each valid cell is a gridcell; aria-label reads out the date and count, aria-selected marks selection, and roving tabindex keeps a single tab stop.",
      "Left and right arrow keys move by week, up and down by day, Home and End jump to the earliest or latest, Enter or Space selects, and Escape hides the tooltip.",
      "Level legend buttons carry aria-pressed and a “highlight level n only” name, and hidden text explains the count range of each level so shade depth is not the only cue.",
      "A live region announces the current cell or the overview; under reduced motion, cell fades and tooltip appearance complete instantly.",
    ],
  },
} satisfies ItemDocs;
