import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "触发器的可见标签，同时作为控件的可访问名称。",
    },
    {
      name: "options",
      description: "按列表顺序排列的选项。",
    },
    {
      name: "placeholder",
      description: "没有选中值时显示的文字。",
    },
    {
      name: "description",
      description: "触发器下方的说明，通过 aria-describedby 关联。",
    },
    {
      name: "id",
      description: "触发器 id，省略时自动生成。",
    },
    {
      name: "className",
      description: "追加在触发器上的类名。",
    },
    {
      name: "...props",
      description: "透传给下拉根节点，包括 value、defaultValue、onValueChange、open、onOpenChange、name、required 与 disabled；ref 指向触发器按钮。",
    },
  ],
  a11y: [
    "触发器、列表与选项的角色和焦点管理由底层下拉原语提供，键盘可以直接进入菜单。",
    "真实值渲染在视觉隐藏的节点里，随值滚动的可视副本对读屏器隐藏，避免同一句话被读两遍。",
    "标签通过 htmlFor 关联触发器，说明文案通过 aria-describedby 关联，选中项读作「名称，已选中」。",
    "方向键在可用项之间移动，Enter 或空格确认，Escape 关闭且不改值，键入字母跳到以该字母开头的选项。",
  ],
  en: {
    props: {
      label: "Visible label of the trigger, also the control's accessible name.",
      options: "Options in list order.",
      placeholder: "Text shown when no value is selected.",
      description: "Hint below the trigger, associated via aria-describedby.",
      id: "Trigger id; generated automatically when omitted.",
      className: "Class name appended to the trigger.",
      "...props": "Passes through to the dropdown root, including value, defaultValue, onValueChange, open, onOpenChange, name, required, and disabled; ref points to the trigger button.",
    },
    a11y: [
      "Roles and focus management for the trigger, list, and options come from the underlying dropdown primitive, so the keyboard can enter the menu directly.",
      "The real value renders in a visually hidden node, and the visible copy that scrolls with the value is hidden from screen readers so the same text is not read twice.",
      "The label is associated with the trigger via htmlFor, the hint via aria-describedby, and the selected item is read as “name, selected”.",
      "Arrow keys move between available options, Enter or Space confirms, Escape closes without changing the value, and typing a letter jumps to the first option starting with it.",
    ],
  },
} satisfies ItemDocs;
