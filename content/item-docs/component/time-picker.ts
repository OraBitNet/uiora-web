import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "可见标签。",
    },
    {
      name: "value",
      description: "受控时间，24 小时制的 \"HH:mm\"。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始时间。",
    },
    {
      name: "onChange",
      description: "返回新的 \"HH:mm\" 值。",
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
      name: "minuteStep",
      description: "相邻选项之间的分钟间隔。",
    },
    {
      name: "format",
      description: "显示格式；存储值始终是 24 小时制。",
    },
    {
      name: "disabled",
      description: "禁用触发器。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "触发器带 aria-haspopup=\"listbox\" 与 aria-expanded；展开后列表是 role=\"listbox\"，选项带 aria-selected。",
    "上下方向键、Home / End 在时间之间移动，Enter 或 Space 选择，Escape 关闭并归还焦点。",
    "显示可以是 12 小时制，可访问名称同时给出上午 / 下午，存储值保持 24 小时制。",
    "输入框与列表的滚动只是视觉层，当前值始终可从 aria-selected 得到。",
  ],
  en: {
    props: {
      label: "Visible label.",
      value: "Controlled time as 24-hour “HH:mm”.",
      defaultValue: "Initial time when uncontrolled.",
      onChange: "Returns the new “HH:mm” value.",
      description: "Help text below the field.",
      placeholder: "Placeholder text shown when there is no value.",
      minuteStep: "Minute interval between adjacent options.",
      format: "Display format; the stored value is always 24-hour.",
      disabled: "Disables the trigger.",
      className: "Class name appended to the root element.",
    },
    a11y: [
      "The trigger has aria-haspopup=\"listbox\" and aria-expanded; the expanded list is role=\"listbox\" with options carrying aria-selected.",
      "Up and Down arrows plus Home / End move between times, Enter or Space selects, and Escape closes and returns focus.",
      "The display can be 12-hour, the accessible name includes AM / PM, and the stored value stays 24-hour.",
      "Scrolling in the input and list is purely visual; the current value is always available from aria-selected.",
    ],
  },
} satisfies ItemDocs;
