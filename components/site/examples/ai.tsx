import demos from "@/content/generated/examples.json";
import type { Example } from "./types";

/**
 * AI 条目统一使用外骨骼预览，示例代码由 registry 的演示文件生成。
 */
export const aiExamples: Record<string, Example[]> = {
  "account-health": [
    {
      title: "客户健康与续约风险",
      demo: "AccountHealthDemo",
      canvas: true,
      shell: true,
      code: demos.items["account-health"].AccountHealthDemo,
    },
  ],
  "agent-approvals": [
    {
      title: "审批队列",
      demo: "AgentApprovalsDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-approvals"].AgentApprovalsDemo,
    },
    {
      title: "投递失败与重试",
      demo: "AgentApprovalsDeliveryError",
      canvas: true,
      shell: true,
      code: demos.items["agent-approvals"].AgentApprovalsDeliveryError,
    },
  ],
  "agent-console": [
    {
      title: "实时运行",
      demo: "AgentConsoleDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-console"].AgentConsoleDemo,
    },
    {
      title: "已完成运行",
      demo: "FinishedRun",
      canvas: true,
      shell: true,
      code: demos.items["agent-console"].FinishedRun,
    },
  ],
  "agent-cursor": [
    {
      title: "协作编辑",
      demo: "AgentCursorDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-cursor"].AgentCursorDemo,
    },
    {
      title: "等待开始",
      demo: "AgentCursorStopped",
      canvas: true,
      shell: true,
      code: demos.items["agent-cursor"].AgentCursorStopped,
    },
  ],
  "agent-orchestrator": [
    {
      title: "并行竞品调研",
      demo: "CompetitorReview",
      canvas: true,
      shell: true,
      code: demos.items["agent-orchestrator"].CompetitorReview,
    },
  ],
  "agent-plan": [
    {
      title: "可编辑草稿",
      demo: "AgentPlanDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-plan"].AgentPlanDemo,
    },
    {
      title: "运行中的计划",
      demo: "AgentPlanRunning",
      canvas: true,
      shell: true,
      code: demos.items["agent-plan"].AgentPlanRunning,
    },
  ],
  "agent-routines": [
    {
      title: "周期代理与自然语言创建",
      demo: "AgentRoutinesDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-routines"].AgentRoutinesDemo,
    },
  ],
  "agent-run": [
    {
      title: "编程代理与审批",
      demo: "AgentRunDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-run"].AgentRunDemo,
    },
  ],
  "agent-status": [
    {
      title: "实时运行与审批回放",
      demo: "AgentStatusDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-status"].AgentStatusDemo,
    },
  ],
  "agent-tasks": [
    {
      title: "后台任务队列",
      demo: "AgentTasksDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-tasks"].AgentTasksDemo,
    },
  ],
  "agent-timeline": [
    {
      title: "多代理时序回放",
      demo: "AgentTimelineDemo",
      canvas: true,
      shell: true,
      code: demos.items["agent-timeline"].AgentTimelineDemo,
    },
  ],
  "ai-answer": [
    {
      title: "带引用的流式回答",
      demo: "AiAnswerDemo",
      canvas: true,
      shell: true,
      code: demos.items["ai-answer"].AiAnswerDemo,
    },
  ],
  "ai-chat": [
    {
      title: "完整会话与回答版本",
      demo: "AiChatDemo",
      canvas: true,
      shell: true,
      code: demos.items["ai-chat"].AiChatDemo,
    },
  ],
  "ai-command": [
    {
      title: "搜索与 AI 提问命令面板",
      demo: "AiCommandDemo",
      canvas: true,
      shell: true,
      code: demos.items["ai-command"].AiCommandDemo,
    },
  ],
  "ai-composer": [
    {
      title: "居中舞台与流式输入器",
      demo: "AiComposerDemo",
      canvas: true,
      shell: true,
      code: demos.items["ai-composer"].AiComposerDemo,
    },
  ],
  "ai-feature-launch": [
    {
      title: "AI 功能发布导览",
      demo: "AiFeatureLaunchDemo",
      canvas: true,
      shell: true,
      code: demos.items["ai-feature-launch"].AiFeatureLaunchDemo,
    },
  ],
  "ai-inline-edit": [
    {
      title: "选区改写与段落补全",
      demo: "AiInlineEditDemo",
      canvas: true,
      shell: true,
      code: demos.items["ai-inline-edit"].AiInlineEditDemo,
    },
  ],
  "ai-insight-card": [
    {
      title: "能解释变化的指标卡",
      demo: "AiInsightCardDemo",
      canvas: true,
      shell: true,
      code: demos.items["ai-insight-card"].AiInsightCardDemo,
    },
  ],
};

