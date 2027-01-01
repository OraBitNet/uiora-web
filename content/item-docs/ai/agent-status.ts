import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "status",
      description: "当前运行状态；省略时使用本地状态与内置操作。",
    },
    {
      name: "activity",
      description: "当前活动、可选图标和计数进度。",
    },
    {
      name: "steps",
      description: "包括等待中步骤的完整运行列表；面板默认展示最后五项。",
    },
    {
      name: "startedAt",
      description: "开始时间；暂停期间不计入活动耗时。",
    },
    {
      name: "endedAt",
      description: "结束时间；省略时在状态停止更新时冻结。",
    },
    {
      name: "agent",
      description: "执行代理或模型名称及状态环内的标识。",
    },
    {
      name: "onPause",
      description: "提供后在工作状态显示暂停操作。",
    },
    {
      name: "onResume",
      description: "提供后在暂停状态显示继续操作。",
    },
    {
      name: "onStop",
      description: "提供后在工作或暂停状态显示停止操作。",
    },
    {
      name: "onApprove",
      description: "提供后在等待审批时显示批准操作与蓝色提醒点。",
    },
    {
      name: "onDeny",
      description: "提供后在等待审批时显示拒绝操作。",
    },
    {
      name: "onRetry",
      description: "提供后在失败状态显示就地重试。",
    },
    {
      name: "onOpenRun",
      description: "提供后在面板底部显示 Open run，窄屏时收为图标按钮。",
    },
    {
      name: "settleAfter",
      description: "完成或停止后回到 Ready 的延迟；null 保留结果。",
    },
    {
      name: "align",
      description: "展开面板相对胶囊的锚定边。",
    },
    {
      name: "expanded",
      description: "受控展开状态。",
    },
    {
      name: "defaultExpanded",
      description: "初始展开状态。",
    },
    {
      name: "onExpandedChange",
      description: "点击、Escape 或外部点击导致展开变化时调用。",
    },
    {
      name: "maxSteps",
      description: "面板中最多显示的近期步骤数。",
    },
    {
      name: "notice",
      description: "添加到读屏状态播报的一次性操作结果。",
    },
    {
      name: "loading",
      description: "显示连接中的状态文案。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "状态胶囊是带 aria-expanded、aria-controls 与完整可访问名称的按钮；Enter 和 Space 切换面板，Escape 关闭后把焦点还给胶囊。",
    "等待审批或失败时，Deny、Approve 与 Retry 位于胶囊主动作之外，避免嵌套交互控件；窄屏收成图标后仍保留明确名称。",
    "状态同时由文字、模型环、完成勾、错误叉与审批提醒点表达；计时使用等宽数字，暂停或失败期间不增长，读屏不逐秒播报。",
    "展开区域使用 run details 命名；分段进度具有最小值、最大值、当前值与文字摘要，最近步骤以有状态的有序列表显示。",
    "受控组件只显示已提供处理函数的操作；异步动作使用 aria-disabled 防止重复提交并保留焦点，失败在面板内的 alert 中说明。",
    "减少动效时移除旋转、扫光、弹簧与宽度过渡；窄屏下计时和次要操作让位给审批按钮，长活动文案通过右缘渐隐保持单行。",
  ],
} satisfies ItemDocs;
