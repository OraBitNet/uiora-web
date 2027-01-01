import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "受控 HTML。只在与编辑器上一次输出的值不同时才重写内容，因此把 onChange 的 html 回填是安全的。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始 HTML，载入时会先净化。",
    },
    {
      name: "defaultMarkdown",
      description: "没有 HTML 初始值时使用的 Markdown 初始内容。",
    },
    {
      name: "onChange",
      description: "每次编辑后调用，返回干净的 html、markdown、纯文本与是否为空。",
    },
    {
      name: "onHistoryChange",
      description: "上报自有撤销栈是否还能后退或前进，便于自建工具栏。",
    },
    {
      name: "placeholder",
      description: "内容为空时显示的占位文本。",
    },
    {
      name: "blockHint",
      description: "光标所在空行上显示的提示。",
    },
    {
      name: "readOnly",
      description: "关闭编辑、浮层与快捷键，同时把编辑面标记为只读。",
    },
    {
      name: "autoFocus",
      description: "挂载后聚焦编辑器，并把光标放到末尾。",
    },
    {
      name: "aria-label",
      description: "编辑面的可访问名称。",
      defaultNote: "\"编辑器\"",
    },
    {
      name: "className",
      description: "根节点上的类名。",
    },
    {
      name: "style",
      description: "根节点的内联样式。",
    },
  ],
  a11y: [
    "编辑面是 role=\"textbox\" 且 aria-multiline，带 aria-label 与只读时的 aria-readonly，键盘焦点由 foundation 的统一焦点环提供。",
    "斜杠菜单是 role=\"listbox\"，通过 aria-controls 与 aria-activedescendant 挂在编辑面上；↑↓ 选择、Enter/Tab 插入、Esc 关闭。",
    "选区浮层是 role=\"toolbar\"，每个格式按钮用 aria-pressed 表达状态，title 里带快捷键；Alt+F10 进入浮层，左右键移动，Esc 回到正文。",
    "格式、链接、撤销等结果经 role=\"status\" 礼貌播报，读屏器不只依赖按钮的视觉状态。",
  ],
  en: {
    props: {
      value: "Controlled HTML. Content is only rewritten when it differs from the value the editor last emitted, so feeding the html from onChange back in is safe.",
      defaultValue: "Initial HTML when uncontrolled; it is sanitized on load.",
      defaultMarkdown: "Markdown used as the initial content when there is no initial HTML value.",
      onChange: "Called after every edit with clean html, markdown, plain text and whether the content is empty.",
      onHistoryChange: "Reports whether the built-in undo stack can still go back or forward, for building custom toolbars.",
      placeholder: "Placeholder text shown when the content is empty.",
      blockHint: "Hint shown on the empty line where the cursor sits.",
      readOnly: "Turns off editing, overlays and shortcuts, and marks the editing surface as read-only.",
      autoFocus: "Focuses the editor after mount and places the caret at the end.",
      "aria-label": "Accessible name of the editing surface.",
      className: "Class name applied to the root node.",
      style: "Inline style for the root node.",
    },
    a11y: [
      "The editing surface is role=\"textbox\" with aria-multiline, an aria-label, and aria-readonly when read-only; keyboard focus uses the shared focus ring from foundation.",
      "The slash menu is role=\"listbox\", attached to the editing surface through aria-controls and aria-activedescendant; ↑↓ to move, Enter/Tab to insert, Esc to close.",
      "The selection overlay is role=\"toolbar\"; each format button expresses its state with aria-pressed and carries its shortcut in the title; Alt+F10 enters the overlay, arrow keys move, Esc returns to the body.",
      "Formatting, link and undo results are announced politely through role=\"status\", so screen readers do not depend on the visual state of the buttons alone.",
    ],
  },
} satisfies ItemDocs;
