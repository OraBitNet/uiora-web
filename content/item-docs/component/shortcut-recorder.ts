import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "必填，字段标签。",
    },
    {
      name: "hideLabel",
      description: "标签只保留给读屏器。",
    },
    {
      name: "value",
      description: "受控快捷键，例如 mod+shift+k；mod 在 Apple 平台读作 Command，其余平台读作 Ctrl。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始快捷键。",
    },
    {
      name: "onValueChange",
      description: "返回新快捷键；选择「仍然使用」后，replaced 是它原先占用的绑定。",
    },
    {
      name: "resetValue",
      description: "重置按钮恢复的快捷键，默认为 defaultValue。",
    },
    {
      name: "bindings",
      description: "已被占用的快捷键，录制到它时会先征求确认。",
    },
    {
      name: "warnReserved",
      description: "同时提示浏览器或系统保留的组合键。",
    },
    {
      name: "requireModifier",
      description: "要求组合中包含 ⌘、Ctrl 或 ⌥；功能键始终允许。",
    },
    {
      name: "platform",
      description: "覆盖自动识别的平台。",
    },
    {
      name: "placeholder",
      description: "还没有快捷键时显示的文案。",
    },
    {
      name: "description",
      description: "字段下方的说明文案。",
    },
    {
      name: "disabled",
      description: "禁止录制。",
    },
    {
      name: "id",
      description: "录制按钮的 id。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
    {
      name: "ShortcutList.groups",
      description: "必填，速查表内容：{ label, items: { label, shortcut, keywords? }[] }。",
      type: "ShortcutListGroup[]",
    },
    {
      name: "ShortcutList.label",
      description: "列表的可访问名称。",
      type: "string",
      defaultNote: "\"Keyboard shortcuts\"",
    },
    {
      name: "ShortcutList.searchable",
      description: "显示搜索框。",
      type: "boolean",
      defaultNote: "true",
    },
    {
      name: "ShortcutList.searchPlaceholder",
      description: "搜索框的占位文案，同时作为其可访问名称。",
      type: "string",
      defaultNote: "\"Search shortcuts\"",
    },
    {
      name: "ShortcutList.highlightPressed",
      description: "按住修饰键时点亮对应的键帽，并淡出用不到它的行。",
      type: "boolean",
      defaultNote: "true",
    },
    {
      name: "ShortcutList.className",
      description: "追加在根节点上的类名。",
      type: "string",
    },
    {
      name: "ShortcutKeys.shortcut",
      description: "必填，例如 mod+k。",
      type: "string",
    },
    {
      name: "ShortcutKeys.pressed",
      description: "来自 usePressedKeys 的按住键集合，匹配的键帽会点亮。",
      type: "ReadonlySet<string>",
    },
    {
      name: "ShortcutKeys.size",
      description: "键帽尺寸。",
      type: "\"sm\" | \"md\"",
      defaultNote: "\"md\"",
    },
    {
      name: "ShortcutKeys.platform",
      description: "覆盖自动识别的平台。",
      type: "\"mac\" | \"other\"",
    },
    {
      name: "ShortcutKeys.className",
      description: "追加在外层节点上的类名。",
      type: "string",
    },
    {
      name: "ShortcutKbd.children",
      description: "必填，键帽上的文字。",
      type: "ReactNode",
    },
    {
      name: "ShortcutKbd.pressed",
      description: "把键帽画成按下并点亮的状态。",
      type: "boolean",
      defaultNote: "false",
    },
    {
      name: "ShortcutKbd.size",
      description: "键帽尺寸。",
      type: "\"sm\" | \"md\"",
      defaultNote: "\"md\"",
    },
    {
      name: "ShortcutKbd...props",
      description: "其余属性透传给 kbd 元素。",
      type: "HTMLAttributes",
    },
  ],
  a11y: [
    "录制按钮是原生 button，录制中用 aria-pressed 表达状态，名称包含「标签 + 口述组合键」。",
    "键帽在录制按钮内对读屏器隐藏；ShortcutKeys 使用 role=\"img\" 并附带口述形式的 aria-label。",
    "录制、结果、冲突与清除都经礼貌播报区域播出，消息行通过 aria-describedby 关联。",
    "冲突时提供「仍然使用」与「取消」两个真实按钮，选择后焦点回到录制按钮；Backspace 与 Delete 都能清除。",
  ],
  en: {
    props: {
      label: "Required. The field label.",
      hideLabel: "Keep the label visible only to screen readers.",
      value: "Controlled shortcut, such as mod+shift+k; mod reads as Command on Apple platforms and Ctrl elsewhere.",
      defaultValue: "Initial shortcut when uncontrolled.",
      onValueChange: "Returns the new shortcut; after choosing “Use anyway”, replaced is the binding it previously occupied.",
      resetValue: "Shortcut restored by the reset button; defaults to defaultValue.",
      bindings: "Shortcuts already taken; recording one of them asks for confirmation first.",
      warnReserved: "Also warn about combinations reserved by the browser or system.",
      requireModifier: "Require the combination to include ⌘, Ctrl, or ⌥; function keys are always allowed.",
      platform: "Override the auto-detected platform.",
      placeholder: "Text shown when there is no shortcut yet.",
      description: "Descriptive text below the field.",
      disabled: "Prevents recording.",
      id: "Id of the record button.",
      className: "Class name appended to the root node.",
      "ShortcutList.groups": "Required. Cheat sheet content: { label, items: { label, shortcut, keywords? }[] }.",
      "ShortcutList.label": "Accessible name of the list.",
      "ShortcutList.searchable": "Show the search box.",
      "ShortcutList.searchPlaceholder": "Placeholder text of the search box, also used as its accessible name.",
      "ShortcutList.highlightPressed": "Light up the matching keycaps while a modifier is held, and dim the rows that don't use it.",
      "ShortcutList.className": "Class name appended to the root node.",
      "ShortcutKeys.shortcut": "Required, such as mod+k.",
      "ShortcutKeys.pressed": "The set of held keys from usePressedKeys; matching keycaps light up.",
      "ShortcutKeys.size": "Keycap size.",
      "ShortcutKeys.platform": "Override the auto-detected platform.",
      "ShortcutKeys.className": "Class name appended to the outer node.",
      "ShortcutKbd.children": "Required. Text on the keycap.",
      "ShortcutKbd.pressed": "Render the keycap in a pressed and lit state.",
      "ShortcutKbd.size": "Keycap size.",
      "ShortcutKbd...props": "Remaining props are forwarded to the kbd element.",
    },
    a11y: [
      "The record button is a native button; while recording it conveys state with aria-pressed, and its name includes “label + spoken combination”.",
      "Keycaps inside the record button are hidden from screen readers; ShortcutKeys uses role=\"img\" with a spoken-form aria-label.",
      "Recording, results, conflicts, and clears are all announced through a polite live region, with the message line linked via aria-describedby.",
      "On conflict, two real buttons “Use anyway” and “Cancel” are offered; after choosing, focus returns to the record button; both Backspace and Delete clear it.",
    ],
  },
} satisfies ItemDocs;
