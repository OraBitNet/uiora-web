import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "value",
      description: "受控值，包含纯文本与带偏移量的提及数组。",
    },
    {
      name: "defaultValue",
      description: "非受控时的初始值，默认空文本且没有提及。",
    },
    {
      name: "onChange",
      description: "每次编辑都返回新文本，以及随之移动或失效的提及。",
    },
    {
      name: "people",
      description: "在 @ 之后提供的人选，包含 id、name 与可选 role、avatar。",
    },
    {
      name: "channels",
      description: "在 # 之后提供的频道，包含 id、name 与可选描述、成员数。",
    },
    {
      name: "onMentionAdd",
      description: "选择某条建议并成为提及后调用。",
    },
    {
      name: "onSubmit",
      description: "开启 submitOnEnter 且文本非空时，回车调用。",
    },
    {
      name: "submitOnEnter",
      description: "回车提交、Shift+回车换行；输入法组词期间的回车不会提交。",
    },
    {
      name: "placeholder",
      description: "空字段的占位文案。",
    },
    {
      name: "minRows",
      description: "起始行数。",
    },
    {
      name: "maxRows",
      description: "增高到这个行数后开始滚动。",
    },
    {
      name: "placement",
      description: "建议面板的展开方向，auto 会在下方空间不足时翻到光标上方。",
    },
    {
      name: "maxSuggestions",
      description: "一次展示的建议数量，匹配度高的排在前面。",
    },
    {
      name: "disabled",
      description: "禁用输入并淡化字段。",
    },
    {
      name: "name",
      description: "透传给 textarea；表单值只有纯文本，保留 id 用 serializeMentions。",
    },
    {
      name: "id",
      description: "透传给 textarea，供外部标签关联。",
    },
    {
      name: "aria-label",
      description: "没有可见标签时使用的可访问名称。",
    },
    {
      name: "aria-describedby",
      description: "帮助或错误文案的 id。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "建议面板是 listbox，条目为 option，用 aria-activedescendant 跟随光标，方向键移动、Enter 选中、Escape 关闭。",
    "提及在文本中是整体 token，退格一次整段删除；@ 与 # 的触发与失效对读屏器保持一致。",
    "开启了 submitOnEnter 时，输入法组词期间的回车不会误提交。",
    "需要外部标签时传 id 与 aria-label；serializeMentions 让表单提交后仍能还原被提及对象的 id。",
  ],
  en: {
    props: {
      value: "Controlled value, containing plain text and an array of mentions with offsets.",
      defaultValue: "Initial value when uncontrolled; defaults to empty text with no mentions.",
      onChange: "Returns the new text on every edit, along with mentions that moved or became invalid.",
      people: "The people offered after @, each with id, name, and optional role and avatar.",
      channels: "The channels offered after #, each with id, name, and optional description and member count.",
      onMentionAdd: "Called after a suggestion is chosen and becomes a mention.",
      onSubmit: "Called on Enter when submitOnEnter is enabled and the text is not empty.",
      submitOnEnter: "Enter submits and Shift+Enter inserts a newline; Enter during IME composition does not submit.",
      placeholder: "Placeholder text for an empty field.",
      minRows: "Starting number of rows.",
      maxRows: "Scrolls once it grows to this many rows.",
      placement: "Expansion direction of the suggestion panel; auto flips above the cursor when there is not enough space below.",
      maxSuggestions: "Number of suggestions shown at once, with higher matches first.",
      disabled: "Disables the input and dims the field.",
      name: "Forwarded to the textarea; the form value is plain text only, keep the id for serializeMentions.",
      id: "Forwarded to the textarea so an external label can reference it.",
      "aria-label": "Accessible name used when there is no visible label.",
      "aria-describedby": "Id of the help or error text.",
      className: "Class name appended to the root node.",
    },
    a11y: [
      "The suggestion panel is a listbox with option items, following the cursor via aria-activedescendant; arrow keys move, Enter selects, Escape closes.",
      "A mention is a single token in the text, removed in one Backspace; the triggering and invalidation of @ and # stay consistent for screen readers.",
      "When submitOnEnter is enabled, Enter during IME composition does not submit by mistake.",
      "To use an external label, pass id and aria-label; serializeMentions lets the form restore the ids of mentioned objects after submission.",
    ],
  },
} satisfies ItemDocs;
