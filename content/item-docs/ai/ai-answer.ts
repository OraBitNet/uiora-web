import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "question",
      description: "问题；空字符串显示建议问题。",
    },
    {
      name: "answer",
      description: "立即显示的结构化成品答案；支持段落、标题、列表、表格与代码。",
    },
    {
      name: "sources",
      description: "按编号排列的来源卡片与可选站点标识。",
    },
    {
      name: "reasoning",
      description: "可展开的思考摘要，段落之间以空行分隔。",
    },
    {
      name: "usage",
      description: "Token、思考秒数与回答耗时。",
    },
    {
      name: "followUps",
      description: "答案下方的相关问题。",
    },
    {
      name: "suggestions",
      description: "空问题状态中的建议入口。",
    },
    {
      name: "title",
      description: "顶栏标题；省略时使用当前问题。",
    },
    {
      name: "model",
      description: "当前模型及其装饰标识。",
    },
    {
      name: "models",
      description: "重新生成菜单中可切换的模型。",
    },
    {
      name: "respond",
      description: "按思考、来源、时长、文本和结束事件流式生成答案；signal 会随停止、新问题与卸载中止。",
    },
    {
      name: "onFeedback",
      description: "赞、踩、原因或撤销反馈时调用。",
    },
    {
      name: "onFollowUp",
      description: "提交追问、相关问题或建议时、开始生成前调用。",
    },
    {
      name: "onShare",
      description: "返回要复制的分享地址。",
    },
    {
      name: "onNewThread",
      description: "开始新线程时调用；省略时清空当前本地内容。",
    },
    {
      name: "loading",
      description: "显示回答骨架。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "问题作为回答区域的二级标题，答案正文按 Markdown 语义生成三级、四级标题、列表、表格和代码块；嵌入页面时不会抢走页面的一级标题。",
    "引用是带来源编号、标题与站点的真实链接；悬停或键盘聚焦会打开只读来源预览，同时标出对应句子与来源卡片，原句仍可选择和朗读。",
    "思考摘要和来源面板通过 aria-expanded 与 aria-controls 控制；打开的来源卡片采用双列或移动端横向滚动，引用联动时会滚动到对应卡片。",
    "流式阶段容器设置 aria-busy，Stop 使用普通按钮取消数据流；错误保留 Try again，防止迟到事件进入已切换的问题。",
    "表格与代码区域可聚焦并在内部横向滚动，表格保留真实表头，代码块保留复制按钮与语言标签；行号对辅助技术隐藏。",
    "重新生成菜单支持方向键与 Switch model 子菜单，Escape 返回触发器；点踩提供可直接选择的原因标签，反馈、版本与分享结果通过独立状态区域播报。",
    "减少动效时去除文字扫光、面板高度、来源卡片淡化、版本切换与图标形变，保留流式分块内容、焦点移动和全部状态。",
  ],
} satisfies ItemDocs;
