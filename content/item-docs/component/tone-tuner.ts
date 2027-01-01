import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "text",
      description: "原始草稿，与 rewrite 一起使用。空行分隔段落，单行换行原样保留。",
    },
    {
      name: "rewrite",
      description: "调用模型并返回纯文本；被新请求取代的调用会中止。请求内含原文、正式度、详细度、声音与可直接使用的 instructions。",
    },
    {
      name: "value",
      description: "受控语气设置，包含 formality、detail 与 voice。",
    },
    {
      name: "defaultValue",
      description: "非受控模式的初始语气。",
    },
    {
      name: "onValueChange",
      description: "预设或滑杆改变语气时调用。",
    },
    {
      name: "onRewrite",
      description: "改写落地后调用，返回当前纯文本与本次使用的语气设置。",
    },
    {
      name: "onCopy",
      description: "Copy 成功复制当前版本后调用。",
    },
    {
      name: "recipient",
      description: "消息收件人，显示在卡片头部；可提供姓名、头像与主题。",
    },
    {
      name: "model",
      description: "改写期间状态文案里显示的模型名称。",
    },
    {
      name: "presets",
      description: "声音选项。选中后同时套用该预设的正式度与详细度；再次点击回到 neutral。",
    },
    {
      name: "debounceMs",
      description: "最后一次改动后等待多久开始改写。",
    },
    {
      name: "showChanges",
      description: "受控的变更高亮状态，与 onShowChangesChange 搭配使用。",
    },
    {
      name: "defaultShowChanges",
      description: "非受控模式下是否高亮相对原文新增的词。",
    },
    {
      name: "onShowChangesChange",
      description: "Changes 开关切换时调用。",
    },
    {
      name: "autoPlay",
      description: "卡片可见时轮播预设，首次指针操作或聚焦后停止；样本默认开启。",
      defaultNote: "true for the uncontrolled sample",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
    },
  ],
  a11y: [
    "声音选项是带 aria-pressed 的切换按钮，放在名为 Voice 的分组中；两个滑杆都有自己的名称，并通过 aria-valuetext 读出 Casual、Neutral 等档位文字而不是数字。",
    "改写期间根节点设置 aria-busy；完成后由礼貌 live region 播报当前版本与正式度、详细度和声音，模拟模式下同时说明没有发送给模型。",
    "新增词使用 mark 元素，头部同时给出变更词数量，因此高亮不是唯一的信息载体；关闭 Changes 只会移除视觉底色。",
    "状态始终由图标和文字共同表达：Original draft、Rewriting、Rewritten 或 Couldn't rewrite，并在失败时提供可键盘访问的 Retry。",
    "Tab 依次经过三个声音选项、两个滑杆、Changes 与 Copy；滑杆支持方向键、Home 与 End。减少动效时句子瞬时换文，自动轮播停止。",
  ],
} satisfies ItemDocs;
