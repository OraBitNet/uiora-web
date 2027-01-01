import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "account",
      description: "客户名称、套餐、ARR、标识、合同起始日与续约日。",
    },
    {
      name: "periods",
      description: "每个时间范围一份数据，包含分数、上期分数、指标、摘要和推荐动作。各范围应保持相同数量的趋势点。",
    },
    {
      name: "period / defaultPeriod / onPeriodChange",
      description: "受控或非受控地选择时间范围；切换时摘要与动作会中止旧请求。",
      type: "string",
      defaultNote: "第一个 period",
    },
    {
      name: "summarize",
      description: "生成风险摘要。返回完整文本后卡片负责流式呈现，切换范围或重新生成时会中止。",
    },
    {
      name: "onAction",
      description: "执行推荐动作。返回 rejected Promise 时显示失败说明和重试。",
    },
    {
      name: "model",
      description: "摘要使用的模型名称与 14px 标识。",
    },
    {
      name: "asOf",
      description: "续约倒计时的基准日期；用于让服务端与测试得到稳定结果。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "卡片是由客户名称命名的 section；分数仪表作为单个图像暴露当前分数与状态，SVG 本身对辅助技术隐藏。",
    "Good、Watch 与 At risk 始终由图标和文字共同表达，趋势线与迷你图只作为视觉补充。",
    "指标来源通过可读名称说明，迷你趋势对读屏器隐藏；数值与状态保持固定列，不依赖颜色区分。",
    "摘要写入期间卡片设置 aria-busy，推荐动作在摘要出现前不可操作；失败状态提供可键盘访问的重试。",
    "动作结果通过礼貌 live region 播报；模拟执行时明确说明没有发送真实邀请或创建真实事件。",
  ],
  en: {
    props: {
      account: "Customer name, plan, ARR, mark, term start, and renewal date.",
      periods: "One entry per range with score, previous score, signals, summary, and recommended action. Keep the same number of trend points across ranges.",
      "period / defaultPeriod / onPeriodChange": "Controlled or uncontrolled range selection. Changing it aborts the previous summary and action request.",
      summarize: "Returns the risk summary text. The card streams it and aborts on range change, regeneration, or unmount.",
      onAction: "Runs the recommended action. Reject the promise to show the failure and retry state.",
      model: "Model name and 14px mark credited on the summary.",
      asOf: "Reference date for the renewal countdown, useful for deterministic server and test renders.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The card is a section named by the customer; the score gauge is one image with its score and band in the accessible name, while the SVG itself is hidden.",
      "Good, Watch, and At risk always pair an icon with text, while trend lines and sparklines are visual supplements.",
      "Signal sources have readable names and the sparklines are hidden from assistive technology; values and status keep stable columns and never rely on color alone.",
      "The card sets aria-busy while the summary is written and keeps the recommended action inert until it appears; failures provide a keyboard-accessible retry.",
      "Action results go to a polite live region, and simulated runs state that no invitation or event was actually created.",
    ],
  },
} satisfies ItemDocs;
