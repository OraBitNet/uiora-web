import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签，同时关联触发器。",
    },
    {
      name: "value",
      description: "当前选中的日期。",
    },
    {
      name: "onChange",
      description: "选择日期时调用；清空按钮返回 undefined。",
    },
    {
      name: "description",
      description: "字段下方的帮助文案。",
    },
    {
      name: "placeholder",
      description: "没有值时显示的占位文本。",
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
      description: "返回 true 即禁用该日期。",
    },
    {
      name: "locale",
      description: "日期格式与月历的本地化设置。",
    },
    {
      name: "format",
      description: "触发器上日期的显示格式。",
    },
    {
      name: "showToday",
      description: "在月历头部加入「今天」按钮。",
    },
    {
      name: "...props",
      description: "其余属性透传给触发器，包括 id、disabled 与 className。",
    },
  ],
  a11y: [
    "触发器是原生 button，带 aria-haspopup=\"dialog\" 与 aria-expanded，名称来自可见 label。",
    "展开后焦点进入月历，Escape 关闭面板并把焦点还给触发器；点击面板外同样关闭。",
    "清空按钮的可访问名称为「Clear date」，帮助文案通过 aria-describedby 关联到触发器。",
    "日期读数按部分滚动只是视觉变化，可访问名称始终是完整日期。",
  ],
  en: {
    props: {
      label: "Visible label, also associated with the trigger.",
      value: "The currently selected date.",
      onChange: "Called when a date is selected; the clear button returns undefined.",
      description: "Help text below the field.",
      placeholder: "Placeholder text shown when there is no value.",
      minDate: "The earliest selectable date.",
      maxDate: "The latest selectable date.",
      disabledDates: "Returning true disables that date.",
      locale: "Localization for the date format and the month grid.",
      format: "Display format for the date on the trigger.",
      showToday: "Adds a “Today” button to the month grid header.",
      "...props": "Remaining props are forwarded to the trigger, including id, disabled, and className.",
    },
    a11y: [
      "The trigger is a native button with aria-haspopup=\"dialog\" and aria-expanded, named by the visible label.",
      "When expanded, focus moves into the month grid; Escape closes the panel and returns focus to the trigger, and clicking outside the panel closes it as well.",
      "The clear button is named “Clear date”, and the help text is linked to the trigger through aria-describedby.",
      "The date readout scrolling by segment is only visual; the accessible name is always the full date.",
    ],
  },
} satisfies ItemDocs;
