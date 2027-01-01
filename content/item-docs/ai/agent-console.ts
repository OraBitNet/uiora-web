import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "代理收到的任务，也是卡片标题。",
    },
    {
      name: "steps",
      description: "按顺序排列的思考、工具调用与答案。新增步骤时保持稳定 id。",
    },
    {
      name: "status",
      description: "控制顶部运行光带和 Stop、Resume 或 Run again 按钮。",
    },
    {
      name: "tokens",
      description: "当前 token 用量，变化时逐位滚动。",
    },
    {
      name: "cost",
      description: "当前成本，单位为美元。",
    },
    {
      name: "runId",
      description: "新一轮运行时改变它，让旧日志退场。",
    },
    {
      name: "onStop",
      description: "运行中显示 Stop；调用方应把 status 设为 stopped。",
    },
    {
      name: "onResume",
      description: "停止后显示 Resume。",
    },
    {
      name: "onRestart",
      description: "完成后显示 Run again。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "每个工具调用都是按钮，名称包含工具、动作和结果，并以 aria-expanded 标记输入输出是否打开。",
    "工具开始、完成和最终答案通过礼貌状态区播报；流式文本不会逐词打断读屏器。",
    "顶部光带、状态点和工具标识都是装饰，对辅助技术隐藏。",
    "减少动效时顶部保持静态画面，工具行与文本即时变化，展开、键盘焦点和结果反馈全部保留。",
  ],
  en: {
    props: {
      title: "The task given to the agent, also used as the card heading.",
      steps: "Ordered thoughts, tool calls, and the answer. Keep ids stable as steps are appended or updated.",
      status: "Controls the running edge and whether Stop, Resume, or Run again is shown.",
      tokens: "Current token usage, with rolling digits.",
      cost: "Current cost in US dollars.",
      runId: "Change it when a new run starts so the previous log fades out.",
      onStop: "Adds Stop while running. Set status to stopped from the callback.",
      onResume: "Adds Resume once stopped.",
      onRestart: "Adds Run again when done.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "Each tool call is a button named with the tool, action, and result, and exposes aria-expanded for its input and output.",
      "Tool starts, completions, and the final answer are announced through a polite status region; streaming text is not read word by word.",
      "The top edge, status dots, and tool marks are decorative and hidden from assistive technology.",
      "Under reduced motion the top edge holds one still frame and rows and text change immediately, while focus and result feedback remain intact.",
    ],
  },
} satisfies ItemDocs;
