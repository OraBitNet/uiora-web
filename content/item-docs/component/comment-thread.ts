import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "comments",
      description: "受控的评论树，可含 replies 嵌套；父评论的回复数由子树自动统计。",
    },
    {
      name: "defaultComments",
      description: "非受控初始评论树；留空时从这份数据开始，由组件自己维护。",
    },
    {
      name: "onCommentsChange",
      description: "评论树变化时回调，第一个参数始终是完整的新树，第二个参数说明变化类型（reply、edit、delete、react）。",
    },
    {
      name: "currentUser",
      description: "当前读者，决定哪些评论可以就地编辑与删除，以及 composer 的头像。",
    },
    {
      name: "people",
      description: "可以 @提及 的候选人；默认取整条线程里出现过的人。",
      defaultNote: "评论树里出现的人",
    },
    {
      name: "resolved",
      description: "受控的已解决状态；为真时整帖折叠为带计数的 chip。",
    },
    {
      name: "defaultResolved",
      description: "非受控的初始已解决状态。",
    },
    {
      name: "onResolvedChange",
      description: "Resolve 或 Reopen 时回调，状态变化同时写入状态区域。",
    },
    {
      name: "title",
      description: "卡片头展示的对象名称，例如「Hero headline」。",
    },
    {
      name: "reactions",
      description: "反应选择器提供的表情。",
    },
    {
      name: "placeholder",
      description: "composer 输入框的占位文案。",
    },
    {
      name: "maxDepth",
      description: "回复的最大层级；更深的回复会挂到允许的最深父评论下。",
    },
    {
      name: "nowLabel",
      description: "新写评论显示的时间标签。",
    },
    {
      name: "labels",
      description: "全部可见与播报文案；计数与名称是函数，方便按语言处理复数。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "整段讨论是带 aria-label 的 section，每条评论是 article，名称读出作者与时间；删除后的评论读出「Deleted comment」，不再暴露正文。",
    "反应按钮带 aria-pressed 与包含表情、人数和是否已选中的名称，表情本体 aria-hidden；折叠回复的开关带 aria-expanded，并用头像叠层提示参与者。",
    "回复与编辑打开后焦点进入输入框；@ 提及输入框是 combobox，带 aria-autocomplete=\"list\"、aria-expanded、aria-controls 与 aria-activedescendant，上下方向键切换候选，Enter 或 Tab 插入，Escape 关闭候选。",
    "输入框里 ⌘ 或 Ctrl + Enter 提交，Escape 取消回复；Delete 先展开确认条并把焦点放在确认按钮上，Escape 收起确认。",
    "Resolve 与 Reopen 切换后焦点移到另一个按钮；reduced motion 下评论展开、输入框高度、反应位移与数字滚动都即时完成。",
  ],
  en: {
    props: {
      comments: "Controlled comment tree, which may contain nested replies; reply counts of parent comments are computed from the subtree.",
      defaultComments: "Initial comment tree for uncontrolled usage; the component starts from this data and manages it internally.",
      onCommentsChange: "Called when the comment tree changes; the first argument is always the complete new tree, and the second describes the change type (reply, edit, delete, react).",
      currentUser: "The current reader, which determines whose comments can be edited and deleted in place, and the avatar in the composer.",
      people: "Candidates available for @mentions; defaults to everyone who appears in the thread.",
      resolved: "Controlled resolved state; when true the whole thread collapses into a chip with a count.",
      defaultResolved: "Initial resolved state for uncontrolled usage.",
      onResolvedChange: "Called on Resolve or Reopen; the change is also written into the status region.",
      title: "Name of the object shown in the card header, for example “Hero headline”.",
      reactions: "Emoji offered by the reaction picker.",
      placeholder: "Placeholder text of the composer input.",
      maxDepth: "Maximum reply depth; deeper replies are attached to the deepest allowed parent comment.",
      nowLabel: "Time label shown on newly written comments.",
      labels: "All visible and announced text; counts and names are functions so pluralization can follow the language.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The whole discussion is a section with an aria-label and each comment is an article whose name reads out the author and the time; a deleted comment is read as “Deleted comment” and no longer exposes its body.",
      "Reaction buttons have aria-pressed and a name containing the emoji, the count and whether it is selected, while the emoji itself is aria-hidden; the toggle for collapsed replies has aria-expanded and shows participants through stacked avatars.",
      "When reply or edit opens, focus enters the input; the @ mention input is a combobox with aria-autocomplete=\"list\", aria-expanded, aria-controls and aria-activedescendant, the up and down arrows change candidates, Enter or Tab inserts, and Escape closes the candidates.",
      "In the input, ⌘ or Ctrl + Enter submits and Escape cancels the reply; Delete first expands a confirmation bar and puts focus on the confirm button, and Escape collapses it.",
      "After toggling Resolve or Reopen focus moves to the other button; under reduced motion comment expansion, input height, reaction shifts and rolling counts all complete instantly.",
    ],
  },
} satisfies ItemDocs;
