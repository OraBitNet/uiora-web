import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "task",
      description: "代理收到的任务，也是列表卡片标题与可访问名称。",
    },
    {
      name: "model",
      description: "执行任务的模型名称与装饰标识。",
    },
    {
      name: "script",
      description:
        "本地演示的步骤、审批差异、修订分支与最终结果；传入 run 时忽略。步骤支持目标文案、用时、工具输入输出和拟议变更。",
    },
    {
      name: "run",
      description:
        "外部运行状态。状态变化会驱动步骤、审批与结果；传入后组件不会自行修改运行数据。",
    },
    {
      name: "autoPlay",
      description: "本地示例是否在进入视口后自动推进；关闭时显示 Start run。",
    },
    {
      name: "onApprove",
      description:
        "批准拟议差异时调用。返回 Promise 时保持审批等待态，reject 时在差异内显示错误。本地示例会在成功后继续运行。",
    },
    {
      name: "onReject",
      description:
        "提交附理由的驳回说明时调用。本地示例在提供 revision 时先修订一次，再次驳回才停止；受控运行由外部更新 run。",
    },
    {
      name: "onOpenPullRequest",
      description:
        "完成后创建拉取请求，返回编号和可选地址。标签会原地切换为 Opening 与 PR 编号；无返回值时模拟 #482 并在 live region 中说明。reject 时显示错误。",
    },
    {
      name: "onRestart",
      description:
        "点击 Restart run 时调用。本地示例会重置步骤、驳回记录与拉取请求状态。",
    },
    {
      name: "loading",
      description:
        "在最终步骤布局中显示加载骨架，并设置根区域的 aria-busy。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "根区域由任务标题命名；可见步骤位于名为 Steps 的有序列表中，带工具或差异的步骤使用 aria-expanded 与 aria-controls 原地展开。",
    "运行开始、等待审批、完成与停止会进入礼貌 live region；拉取请求使用第二个 live region，模拟结果会明确说明没有创建真实 PR。",
    "文件标签采用单一 Tab 停点，左右方向键、Home 与 End 切换文件；隐藏面板保持 inert，差异中的增删行会读出 Added 或 Removed。",
    "驳回说明输入框支持 Enter 发送与 Escape 取消，取消后焦点回到 Reject；作出决定后焦点回到对应步骤，避免原按钮卸载后焦点丢失。",
    "状态同时使用图标、动词时态、目标文案与颜色表达；工具输入输出、差异行号、文件统计和检查结果都提供可读文本。",
    "异步批准、驳回、重启与 PR 操作保留失败信息与重试路径；减少动效时移除步骤位移、交叉淡入、流光、勾线动画与自动滚动摘要。",
  ],
  en: {
    props: {
      task: "The user request shown as the card title and accessible section name.",
      model: "Model name and decorative mark for the agent doing the work.",
      script:
        "Local steps, reviewable changes, revision branch, and final result. Ignored when run is set. Steps can include target text, duration, tool input/output, and a proposed change.",
      run: "Live run state. Status changes drive steps, approval, and results; the component does not mutate run when it is supplied.",
      autoPlay:
        "Whether the local example advances automatically when in view. Disabled shows a Start run button.",
      onApprove:
        "Called when a proposed change is approved. A promise keeps the approval pending, rejection shows an inline error, and the local example continues after success.",
      onReject:
        "Called with the note when a change is sent back. A local script with a revision revises once and stops on a second rejection; controlled runs update run externally.",
      onOpenPullRequest:
        "Opens a pull request after completion and returns a number with an optional URL. The label morphs from Opening to the PR number; without a result it simulates #482 and announces that preview state. Rejection shows an error.",
      onRestart:
        "Called by Restart run. The local example resets steps, rejection history, and pull-request state.",
      loading:
        "Shows loading rows in the final step layout and applies aria-busy to the root region.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The root section is named by the task; visible steps form an ordered list named Steps, and steps with tools or diffs open in place with aria-expanded and aria-controls.",
      "Run start, waiting for approval, completion, and stopping are announced in a polite live region. A second live region reports pull requests and explicitly identifies simulated results.",
      "The file tabs use one Tab stop and support Arrow Left, Arrow Right, Home, and End. Hidden panels remain inert, and changed lines announce Added or Removed.",
      "The rejection note sends with Enter and cancels with Escape, returning focus to Reject. After a decision focus returns to the matching step so it is never stranded when a button unmounts.",
      "Icons, verb tense, target text, and color all express status. Tool input/output, diff numbering, file stats, and checks retain readable text.",
      "Approval, rejection, restart, and pull-request failures keep an inline retry path. Reduced motion removes step travel, crossfades, shimmer, check drawing, and summary streaming.",
    ],
  },
} satisfies ItemDocs;
