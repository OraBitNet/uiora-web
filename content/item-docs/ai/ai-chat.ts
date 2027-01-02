import type { ItemDocs } from "../types";

export default {
  props: [
    { name: "respond", description: "按推理、工具、来源和文本事件流式生成回答；signal 会在停止、重试、切换会话和卸载时中止。" },
    { name: "models", description: "顶栏和输入区可选择的模型，包含名称、说明与装饰标识。" },
    { name: "defaultModel", description: "首次选中的模型 id；省略时使用第一个模型。" },
    { name: "initialMessages", description: "初始会话；末尾只有用户消息时会自动开始回答。" },
    { name: "title", description: "当前会话标题；省略时根据第一条用户消息生成。" },
    { name: "history", description: "标题菜单中的历史会话，每个会话保留自己的消息与滚动位置。" },
    { name: "suggestions", description: "空会话状态最多显示三个建议入口。" },
    { name: "greeting", description: "空会话标题。" },
    { name: "placeholder", description: "输入框提示文字和无障碍名称。" },
    { name: "autoPlay", description: "没有接入服务且没有初始消息时播放一次示例会话；首次交互后停止。" },
    { name: "onFeedback", description: "赞、踩或清除评价时调用，并携带对应回答。" },
    { name: "onModelChange", description: "用户切换模型时调用；已有回答继续保留自己的模型标识。" },
    { name: "onNewChat", description: "开始新会话时调用。" },
    { name: "onMessagesChange", description: "可见分支稳定后返回消息快照，用于会话持久化。" },
    { name: "labels", description: "覆盖新建会话、输入、停止、复制和播报等系统文案。" },
    { name: "className", description: "根节点附加样式类名。", type: "string" },
  ],
  a11y: [
    "根区域具有当前会话名称，每轮消息使用 article；思考和流式回答期间设置 aria-busy，状态通过 polite 活区播报。",
    "推理、工具和版本区域使用真实按钮或可聚焦摘要，展开时暴露 aria-expanded；版本切换带有上一版和下一版名称。",
    "引用是带编号、来源标题与域名的链接，悬停或键盘聚焦显示只读预览且不允许注入原始 HTML。",
    "停止、重试、复制、编辑、点赞和点踩都有独立名称，赞踩使用 aria-pressed；错误同时提供图标和文字，不只依赖颜色。",
    "输入框保留原生 textarea 的 IME、撤销和 Shift Enter 换行；Escape 在流式阶段停止回答，方向键操作自定义菜单。",
    "减少动效时移除跨会话、流式分块、菜单和版本切换动画，但保留停止、失败、复制和评价的全部状态与播报。",
  ],
} satisfies ItemDocs;
