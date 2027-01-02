import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "items",
      description:
        "可搜索的页面与动作，包含 id、label、group、icon、meta、shortcut、keywords、suggested 与 onSelect；空查询时只显示 suggested 项目。",
    },
    { name: "onSelect", description: "选择页面或动作时调用；关闭外层对话框和导航由应用负责。" },
    {
      name: "onAsk",
      description:
        "接收问题和 { signal, append, setSources }；append 流式追加文本，setSources 提前显示来源，可返回最终 text、sources 与 actions。重新提问或返回时 signal 中止。",
    },
    { name: "onAction", description: "回答后的建议动作完成时调用，并返回最终的完成标签。" },
    { name: "onSourceSelect", description: "选择没有 href 的来源或内联引用时调用；带地址的来源直接在新标签页打开。" },
    { name: "suggestedQuestions", description: "Ask AI 模式为空时显示的问题。" },
    { name: "model", description: "输入栏、回答状态和底栏中显示的模型名称与标识。" },
    { name: "defaultMode", description: "首次显示的模式：搜索或提问。" },
    { name: "defaultQuery", description: "首次输入内容。" },
    { name: "onModeChange", description: "搜索与提问模式切换时调用。" },
    { name: "onClose", description: "搜索模式为空时再次按 Escape 调用，用于关闭外层对话框。" },
    { name: "placeholder", description: "分别覆盖搜索和提问模式的输入提示。" },
    { name: "thinkingLabel", description: "等待首个回答内容时显示的状态。" },
    {
      name: "autoPlay",
      description:
        "未传入 items 与 onAsk 时默认开启；在视口内循环演示搜索和提问，首次真实指针或键盘交互后停止，减少动效时关闭。",
    },
    { name: "hotkey", description: "监听 Cmd 或 Ctrl + K，并把焦点移回输入框。" },
    {
      name: "height",
      description: "结果区域固定高度，默认 392px；预览使用 300px，切换模式、提交问题与流式回答时保持尺寸稳定。",
    },
    { name: "elevated", description: "在对话框或浮层内显示更明显的投影。" },
    { name: "className", description: "根节点附加样式类名。", type: "string" },
    { name: "aria-label", description: "命令面板的无障碍名称，默认 Command palette。", type: "string" },
  ],
  a11y: [
    "输入框是拥有当前 listbox 的 combobox，当前项通过 aria-activedescendant 宣布，方向键导航时焦点始终留在输入框。",
    "页面、问题与建议动作按组暴露真实 option 语义；滑动高亮只做视觉提示，选中状态同时写入 aria-selected。",
    "来源标签与内联引用是带完整标题和说明的链接或按钮，悬停、聚焦或选中时会同步强调对应来源。",
    "动作运行、完成和失败同时改变标签、图标与活区播报，不只依赖颜色；失败后 Enter 可重试。",
    "固定高度容器保留内部滚动，长标签与附加信息按优先级截断；窄容器隐藏导航提示和次要元信息，不隐藏操作。",
    "减少动效时关闭自动演示、视图位移、高亮滑动、文字分块淡入、旋转加载和完成勾缩放，保留全部状态与键盘路径。",
  ],
} satisfies ItemDocs;
