import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description: "可搜索的命令列表。每项包含唯一 id 与 label，可选 description、group、keywords、icon 与 shortcut。",
    },
    {
      name: "placeholder",
      description: "搜索输入框的占位文案。",
    },
    {
      name: "onSelect",
      description: "点击命令或按 Enter 时调用，参数是原始命令对象。",
    },
    {
      name: "onClose",
      description: "执行命令、搜索词为空时按 Escape，或点击关闭按钮触发。",
    },
    {
      name: "label",
      description: "面板与输入框的可访问名称。",
    },
    {
      name: "autoFocus",
      description: "挂载后是否立即聚焦搜索输入框。",
    },
  ],
  a11y: [
    "面板是带可访问名称的 section，搜索框是 combobox，结果列表是 listbox，每个命令是 option，并用 aria-activedescendant 指向高亮项。",
    "命令按 group 分组，每组用 aria-labelledby 关联组标题；装饰图标与快捷键键帽对读屏器隐藏。",
    "上下方向键、Home/End、Enter 与 Escape 均可操作；结果数量写入 polite 实时区域。",
    "关闭按钮提供可读名称；reduced motion 下入场与布局弹簧即时完成。",
  ],
  en: {
    props: {
      items: "Searchable command list. Each item has a unique id and label, with optional description, group, keywords, icon, and shortcut.",
      placeholder: "Placeholder text for the search field.",
      onSelect: "Called when a command is clicked or confirmed with Enter, with the original command item.",
      onClose: "Called by Escape or the close button when the query is empty.",
      label: "Accessible name for the panel and the search field.",
      autoFocus: "Whether to focus the search field as soon as the palette mounts.",
    },
    a11y: [
      "The panel is a labelled section; the search field is a combobox, the result list is a listbox, each command is an option, and aria-activedescendant tracks the highlighted item.",
      "Commands are grouped, with each group labelled through aria-labelledby; decorative icons and shortcut keycaps are hidden from screen readers.",
      "Arrow keys, Home/End, Enter, and Escape all work; the result count is written to a polite live region.",
      "The close button has a readable name; under reduced motion the entrance and layout springs complete instantly.",
    ],
  },
} satisfies ItemDocs;
