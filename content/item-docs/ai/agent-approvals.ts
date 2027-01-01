import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "requests",
      description: "按队列顺序排列的待审批工具调用；第一项默认获得焦点。",
    },
    {
      name: "rules",
      description: "已有的长期允许规则。同 tool.id 命中，agent 作用域还要求 agent.id 相同。",
    },
    {
      name: "resolved",
      description: "按最新优先排列的历史决策，用于 Resolved 审计日志。",
    },
    {
      name: "reviewer",
      description: "记录在决策与日志中的审批人。",
    },
    {
      name: "workspace",
      description: "工作区名称，用于工作区范围规则。",
    },
    {
      name: "title",
      description: "卡片标题。",
    },
    {
      name: "onDecision",
      description: "提交批准、拒绝或规则覆盖结果。返回 Promise 时保持发送态，reject 时显示错误、Retry 与 Deny。",
    },
    {
      name: "onRuleChange",
      description: "新增或删除长期规则时调用，用于持久化。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
    },
  ],
  a11y: [
    "当前请求是由标题命名的 group，位于可聚焦区域中；每次决策后焦点回到区域，避免原按钮消失后键盘用户失去位置。",
    "J、K、A、D 与 Enter 在卡片内生效，但在输入框、菜单和规则浮层中保持安静，编辑参数时不会误批准。",
    "风险与结果始终由图标和文字共同表达；Approved、Denied、Allowed by rule 与 Not sent 都写入可读文案。",
    "可编辑参数是名称包含标签、值和编辑意图的按钮；点击进入时按落点放置光标，并提供具名保存与取消按钮，修改后还有隐藏的 edited 说明与恢复按钮。",
    "队列行是带代理、摘要与风险的按钮；Resolved 开关使用 aria-expanded 与 aria-controls 连接日志。",
    "决策、编辑、规则增删与失败均通过礼貌 live region 播报，模拟投递同时说明没有到达真实代理。",
  ],
  en: {
    props: {
      requests: "Pending tool calls in queue order. The first one is focused by default.",
      rules: "Existing standing rules. Rules match tool.id, and agent-scoped rules also match agent.id.",
      resolved: "Previous decisions, newest first, for the Resolved audit log.",
      reviewer: "Person recorded in decisions and the audit log.",
      workspace: "Workspace name used by workspace-wide rules.",
      title: "Card heading.",
      onDecision: "Submits approval, denial, or a rule-covered outcome. A promise keeps the sending state; rejection shows error, Retry, and Deny.",
      onRuleChange: "Called when a standing rule is added or removed so it can be persisted.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The focused request is a group named by its title inside a focusable region; after each decision focus returns to the region so the disappearing button never strands the keyboard user.",
      "J, K, A, D, and Enter work throughout the card but stay quiet in fields, menus, and the rules popover, so editing an argument never approves it.",
      "Risk and outcomes always pair an icon with words; Approved, Denied, Allowed by rule, and Not sent are written in the accessible text.",
      "Editable arguments are buttons named with their label, value, and edit intent; a click places the caret at the pointer, named save and cancel buttons appear, and an edited row adds a hidden edited note and a named restore control.",
      "Queue rows are buttons named with the agent, summary, and risk; the Resolved toggle connects to the log with aria-expanded and aria-controls.",
      "Decisions, edits, rule changes, and failures are announced in a polite live region, and simulated delivery states that nothing reached a real agent.",
    ],
  },
} satisfies ItemDocs;
