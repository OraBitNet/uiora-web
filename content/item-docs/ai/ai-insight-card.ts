import type { ItemDocs } from "../types";

export default {
  props: [
    { name: "metric", description: "标签、周期、当前值、比较值、两套系列、数据点标签、格式函数和增减方向。" },
    { name: "insight", description: "没有接入服务时的本地解释，包含文本分段和最多三个贡献驱动项。" },
    { name: "followUps", description: "解释下方的追问；可携带本地答案，也可由 explain 返回真实答案。" },
    { name: "explain", description: "接收指标、追问和中止信号并返回完整解释；拒绝时显示错误和重试。" },
    { name: "onExplain", description: "首次解释或选择追问、开始生成前调用。" },
    { name: "autoPlay", description: "没有真实 explain 时在卡片可见后循环播放解释和追问示例；存在真实 explain 时默认关闭。" },
    { name: "thinkingLabel", description: "等待分析结果时的状态文字。" },
    { name: "source", description: "页脚的数据来源；传入 null 隐藏。" },
    { name: "model", description: "页脚的分析模型；传入 null 隐藏。" },
    { name: "labels", description: "覆盖解释、停止、隐藏、重试和图表名称等系统文案。" },
    { name: "className", description: "根节点附加样式类名。", type: "string" },
  ],
  a11y: [
    "卡片以指标名称标记；Explain 按钮通过 aria-expanded 和 aria-controls 控制解释区域，流式阶段变为 Stop。",
    "趋势图是可聚焦 group，左右方向键逐点读取，Home、End 和 Escape 跳转或清除；读数通过 polite 活区宣布。",
    "增减和驱动项同时带正负号与文字；文本尚未读到的驱动项对辅助技术隐藏，读到后才进入可访问树。",
    "解释开始、完整文本、停止与错误通过活区播报；没有 explain 时明确说明回答来自示例数据。",
    "追问按钮使用 aria-pressed，运行期间不可重复触发；错误保留重试，当前请求中止后不会覆盖新问题。",
    "减少动效时移除面板高度、标注、贡献条和分块淡入，保留图表读数、全部文本与键盘操作。",
  ],
} satisfies ItemDocs;
