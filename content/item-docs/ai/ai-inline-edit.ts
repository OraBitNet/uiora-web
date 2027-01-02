import type { ItemDocs } from "../types";

export default {
  props: [
    { name: "defaultDocument", description: "初始标题与纯文本段落；文档在内部保持非受控，避免输入时重置光标。" },
    { name: "onRequestEdit", description: "接收所选文字、指令、周围内容和段落位置，返回文本异步流或完整替换文字；signal 会随停止、关闭和卸载中止。" },
    { name: "onSuggest", description: "光标位于段落末尾时返回续写文字或 null；移动光标、继续输入或卸载会中止请求。" },
    { name: "actions", description: "选区浮层中可选的快捷改写动作。" },
    { name: "onChange", description: "输入稳定、应用改写、接受补全以及 AI 撤销重做后返回完整文档。" },
    { name: "author", description: "文档头部显示的名称与可选头像。" },
    { name: "labels", description: "覆盖 Ask AI、提示、停止、接受、拒绝、重试和示例状态等系统文案。" },
    { name: "className", description: "根节点附加样式类名。", type: "string" },
  ],
  a11y: [
    "选中文字后，选区上方出现 Ask AI 入口并打开带 listbox 的对话框；没有选区时按 Cmd 或 Ctrl + K 会选择光标所在的句子。",
    "每个段落都是原生 contenteditable textbox，具有段落编号名称，保留系统光标、选区、撤销和输入法组合输入。",
    "选区工具和指令层是带 listbox 的对话框式浮层；方向键、Enter 和 Escape 可运行动作、提交自由指令或关闭。",
    "差异中的每个待处理片段都可聚焦，并以“将某段改为某段”命名；Enter 接受、Backspace 拒绝，Cmd 或 Ctrl + Enter 接受全部。",
    "删除与插入同时使用删除线、底色和文本内容表达；预览与已应用结果通过活区播报，错误使用 alert 与重试按钮。",
    "续写文字对辅助技术隐藏，不进入段落内容；Tab 接受、Escape 取消的结果由页脚提示和活区共同说明。",
    "Cmd 或 Ctrl + K 只在焦点位于文档内时生效；AI 撤销重做不会抢占文本输入时浏览器自己的撤销栈。减少动效时保留全部差异与状态。",
  ],
} satisfies ItemDocs;
