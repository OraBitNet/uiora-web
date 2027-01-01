import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "steps",
      description: "计划步骤，包含标题、状态、活动行、代理备注、错误和完成耗时。",
    },
    {
      name: "status",
      description: "传入后组件完全受控，不再自行推进状态。",
    },
    {
      name: "goal",
      description: "计划要完成的目标，显示在标题下并进入可访问名称。",
    },
    {
      name: "model",
      description: "编写计划的模型名称和 16px 标识。",
    },
    {
      name: "summary",
      description: "完成后显示的一行摘要，总耗时由完成步骤累加。",
    },
    {
      name: "onApprove",
      description: "批准草稿时返回最终顺序、已修剪标题且不含空步骤的计划。",
    },
    {
      name: "onChange",
      description: "任何草稿编辑完成后调用。",
    },
    {
      name: "onStepAction",
      description: "失败步骤重试或跳过时调用。",
    },
    {
      name: "onKeepPlanning",
      description: "请求代理再建议一个步骤。",
    },
    {
      name: "onPauseChange",
      description: "暂停或继续运行。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "计划是按模型与目标命名的 section，步骤是有序列表；读屏器会读出总数和当前位置。",
    "每个步骤在标题前以文字播报 Pending、In progress、Done、Failed 或 Skipped，并用不同形状强化状态。",
    "失败步骤显示 Failed 文案、原因以及具名的 Retry 与 Skip 按钮；跳过的步骤在标题旁写明 Skipped。",
    "标题是可编辑文本框，并由隐藏提示说明 Alt 加方向键与 Escape；把手和删除按钮的名称包含步骤与位置。",
    "编辑、批准、完成、插入、失败、暂停与最终摘要统一通过礼貌状态区播报，模拟状态也会说明。",
    "焦点跟随操作：重排后留在原步骤，删除后移到相邻步骤，批准后进入 Pause，Retry 或 Skip 后回到运行控制。",
    "草稿阶段显示空的进度轨道；批准后进度线成为带文字值的 progressbar。键盘焦点沿用 foundation 的统一焦点环，减少动效时保留全部状态与焦点移动。",
  ],
  en: {
    props: {
      steps: "Plan steps with title, state, activity lines, agent note, error, and completion duration.",
      status: "When supplied, steps and status drive the plan and the component does not advance itself.",
      goal: "Goal shown under the header and used in the accessible name.",
      model: "Model name and 16px mark that wrote the plan.",
      summary: "One line shown after completion; total time is the sum of completed step durations.",
      onApprove: "Returns the final ordered plan with trimmed titles and empty steps removed.",
      onChange: "Called after every completed draft edit.",
      onStepAction: "Called when a failed step is retried or skipped.",
      onKeepPlanning: "Requests one more suggested step from the agent.",
      onPauseChange: "Pauses or resumes the run.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The plan is a section named by the model and goal, and the steps are an ordered list so a screen reader announces the count and each position.",
      "Every step announces Pending, In progress, Done, Failed, or Skipped before its title and reinforces the state with a distinct shape.",
      "A failed step shows Failed, its reason, and named Retry and Skip buttons; skipped steps say Skipped beside the title.",
      "Titles are text fields described by a hidden hint for Alt plus arrow keys and Escape; grips and remove buttons are named with their step and position.",
      "Edits, approval, completion, insertion, failure, pause, and the final summary are announced through one polite status region that also names simulation.",
      "Focus follows the action: a moved step keeps focus, a removed step hands focus to its neighbour, Approve hands it to Pause, and Retry or Skip return it to the run controls.",
      "Draft shows an empty progress track; after approval it becomes a progressbar with a text value. Keyboard focus uses the shared foundation ring, and reduced motion keeps every state and focus move.",
    ],
  },
} satisfies ItemDocs;
