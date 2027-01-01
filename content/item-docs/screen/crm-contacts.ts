import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "contacts",
      description: "联系人记录。",
    },
    {
      name: "defaultContacts",
      description: "非受控初始联系人。",
      defaultNote: "内置示例数据",
    },
    {
      name: "onContactsChange",
      description: "联系人变化回调。",
    },
    {
      name: "stages",
      description: "交易阶段。",
      defaultNote: "[\"Qualified\", \"Proposal\", \"Negotiation\", \"Won\"]",
    },
    {
      name: "selectedId",
      description: "受控记录 ID。",
    },
    {
      name: "defaultSelectedId",
      description: "初始记录 ID。",
    },
    {
      name: "onSelectedChange",
      description: "记录选择变化回调。",
    },
    {
      name: "currentUser",
      description: "当前用户名称。",
      defaultNote: "\"Ryan Sullivan\"",
    },
    {
      name: "currentUserEmail",
      description: "当前用户邮箱。",
      defaultNote: "\"ryan@vela.so\"",
    },
    {
      name: "owners",
      description: "负责人列表。",
    },
    {
      name: "defaultTasks",
      description: "初始跟进任务。",
    },
    {
      name: "onTasksChange",
      description: "任务变化回调。",
    },
    {
      name: "today",
      description: "相对日期基准。",
      defaultNote: "\"2026-11-12\"",
    },
    {
      name: "workspace",
      description: "工作区名称。",
      defaultNote: "\"Vela\"",
    },
    {
      name: "monthlyTarget",
      description: "月度成交目标。",
      defaultNote: "250000",
    },
    {
      name: "defaultView",
      description: "默认联系人视图。",
      defaultNote: "\"all\"",
    },
    {
      name: "defaultPage",
      description: "默认页面。",
      defaultNote: "\"people\"",
    },
    {
      name: "currency",
      description: "货币代码。",
      defaultNote: "\"USD\"",
    },
    {
      name: "locale",
      description: "格式化区域。",
      defaultNote: "\"en-US\"",
    },
    {
      name: "title",
      description: "联系人页面标题。",
      defaultNote: "\"Contacts\"",
    },
    {
      name: "className",
      description: "根节点附加 class。",
    },
  ],
  a11y: [
    "联系人、公司、交易和任务视图共用原生表格、复选框和键盘可聚焦行。",
    "搜索、筛选、记录面板和任务编辑器提供可读名称与状态反馈。",
  ],
  en: {
    a11y: [
      "Contacts, companies, deals, and tasks use semantic grids, checkboxes, and keyboard-focusable rows.",
      "Search, filters, the record panel, and task editor expose readable names and state feedback.",
    ],
  },
} satisfies ItemDocs;
