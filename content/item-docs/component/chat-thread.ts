import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "participants",
      description: "会话参与者，每项含 id、name 与可选头像；消息通过 authorId 关联。",
    },
    {
      name: "currentUserId",
      description: "当前用户的参与者 id，决定消息靠哪一侧、哪些回执与状态需要展示。",
    },
    {
      name: "messages",
      description: "受控消息列表，从旧到新；每项可含 text、attachments、reactions 与 status。",
    },
    {
      name: "defaultMessages",
      description: "非受控初始消息；发送后组件自行追加。",
    },
    {
      name: "typing",
      description: "正在输入中的参与者 id，显示为「正在输入」指示。",
    },
    {
      name: "readBy",
      description: "每位参与者已读到的最后一条消息 id；其头像停在该消息下并随回执滑动。",
    },
    {
      name: "onSend",
      description: "发送回调，收到文本与待发文件；非受控线程也会自行追加这条消息。",
    },
    {
      name: "onReact",
      description: "选择或取消表情时回调。",
    },
    {
      name: "onRetry",
      description: "失败消息的 Retry 回调。",
    },
    {
      name: "reactions",
      description: "消息反应选择器提供的表情。",
    },
    {
      name: "placeholder",
      description: "composer 输入框的占位文案。",
    },
    {
      name: "composer",
      description: "是否显示 composer。",
    },
    {
      name: "allowAttachments",
      description: "是否显示附件按钮并接受粘贴与拖放。",
    },
    {
      name: "accept",
      description: "附件按钮允许的文件类型，与 input 的 accept 相同。",
    },
    {
      name: "groupWindow",
      description: "同一人的消息间隔小于这个毫秒数时合并为一组。",
    },
    {
      name: "locale",
      description: "日期分隔与时间标签使用的语言区域。",
    },
    {
      name: "label",
      description: "消息记录的可访问名称。",
    },
    {
      name: "labels",
      description: "全部可见与播报文案，含 composer 的发送、附件与移除文件名称。",
    },
    {
      name: "className",
      description: "追加在根节点上的类名。",
    },
  ],
  a11y: [
    "消息列表是 role=\"log\"，带 aria-live=\"polite\" 与 aria-relevant=\"additions\"，新消息到达时播报；每条消息以作者与时间命名。",
    "输入框 Enter 发送、Shift+Enter 换行，输入法组合期间不会误发；无内容时发送按钮用 aria-disabled 保持焦点，不把焦点丢回页面。",
    "每条消息的反应按钮带 aria-pressed 与含表情和人数的名称；表情选择器是 role=\"group\"，方向键移动、Escape 关闭并把焦点还给触发按钮。",
    "已读回执是 role=\"img\"，名称列出已读的人；sending、sent、delivered、read 与 failed 都有文本，失败消息附 Retry 按钮，不只靠颜色区分。",
    "输入中提示与「Jump to latest / n new messages」按钮同时提供可见文本与 status 播报；reduced motion 下滚动、消息入场、头像位移与计数滚动即时完成。",
  ],
  en: {
    props: {
      participants: "Conversation participants, each with id, name and an optional avatar; messages link via authorId.",
      currentUserId: "Participant id of the current user, which decides which side messages sit on and which receipts and status are shown.",
      messages: "Controlled message list from oldest to newest; each item may contain text, attachments, reactions and status.",
      defaultMessages: "Initial messages for uncontrolled usage; the component appends to them after sending.",
      typing: "Ids of participants who are typing, shown as a “typing” indicator.",
      readBy: "Id of the last message each participant has read; their avatar sits under that message and slides with the receipts.",
      onSend: "Send callback that receives the text and the pending files; an uncontrolled thread also appends this message itself.",
      onReact: "Called when an emoji is added or removed.",
      onRetry: "Retry callback for a failed message.",
      reactions: "Emoji offered by the message reaction picker.",
      placeholder: "Placeholder text of the composer input.",
      composer: "Whether to show the composer.",
      allowAttachments: "Whether to show the attachment button and accept paste and drag and drop.",
      accept: "File types allowed by the attachment button, the same as accept on an input.",
      groupWindow: "Messages from the same person less than this many milliseconds apart are grouped together.",
      locale: "Locale used for date separators and time labels.",
      label: "Accessible name of the message log.",
      labels: "All visible and announced text, including the composer's send, attachment and remove-file names.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The message list is role=\"log\" with aria-live=\"polite\" and aria-relevant=\"additions\", so new messages are announced; each message is named by author and time.",
      "Enter sends and Shift+Enter inserts a newline in the input, and nothing is sent while an input method editor is composing; when there is no content the send button uses aria-disabled to keep focus instead of dropping it back to the page.",
      "Each message's reaction button has aria-pressed and a name containing the emoji and the count; the emoji picker is role=\"group\", arrow keys move, and Escape closes it and returns focus to the trigger button.",
      "Read receipts are role=\"img\" with a name listing who has read; sending, sent, delivered, read and failed all have text, failed messages include a Retry button, and color is never the only signal.",
      "The typing indicator and the “Jump to latest / n new messages” button provide both visible text and status announcements; under reduced motion scrolling, message entrance, avatar shifts and rolling counts complete instantly.",
    ],
  },
} satisfies ItemDocs;
