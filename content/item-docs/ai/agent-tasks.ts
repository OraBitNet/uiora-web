import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "tasks",
      description: "最新优先的后台任务；传入后完全受控，省略时运行本地队列。",
    },
    {
      name: "repositories",
      description: "输入区可选仓库、分支及默认分支。",
    },
    {
      name: "models",
      description: "模型选择项、简称与提供方标识。",
    },
    {
      name: "onStart",
      description: "启动任务时调用；reject 时保留输入并显示错误。",
    },
    {
      name: "onCreatePullRequest",
      description: "从待审阅任务创建拉取请求并返回编号与可选地址。",
    },
    {
      name: "onCancel",
      description: "取消排队或运行中的任务。",
    },
    {
      name: "onRetry",
      description: "重试失败或已取消的任务。",
    },
    {
      name: "onArchive",
      description: "归档终态任务，成功后显示六秒撤销入口。",
    },
    {
      name: "onRestoreArchived",
      description: "撤销归档时通知数据源恢复任务。",
    },
    {
      name: "defaultFilter",
      description: "初始筛选。",
    },
    {
      name: "loading",
      description: "在最终列表布局中显示任务骨架。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "输入区使用具名文本域；仓库、分支与模型使用带 radio 菜单项的 Radix 下拉菜单，方向键选择，Escape 关闭并把焦点还给触发按钮。",
    "筛选器是一个键盘停靠的 segmented control，方向键、Home 与 End 移动选择，计数随状态滚动但仍以完整数字供辅助技术读取。",
    "每个任务标题行都是按钮，通过 aria-expanded 和 aria-controls 连接详情；折叠的步骤、文件与检查保持挂载并设为 inert。",
    "排队、设置、运行、待审阅、合并、失败和取消同时由图标、文字与状态标记表达，不仅依赖颜色；耗时同时提供紧凑显示与完整播报。",
    "取消后焦点移到 Retry，重试后移到 Cancel，创建拉取请求后回到任务标题；归档后移到相邻任务或 Undo。",
    "当前步骤的流光不逐词播报；任务开始、状态变化、操作完成、拉取请求创建和恢复通过礼貌状态区宣布。",
    "减少动效时停止旋转、流光、弹簧和高度动画，但保留标签、焦点移动、状态与六秒撤销入口；窄屏中筛选和操作区允许换行，不隐藏核心决策。",
  ],
} satisfies ItemDocs;
