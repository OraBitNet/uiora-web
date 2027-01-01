import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "routines",
      description: "按展示顺序排列的周期任务。传入新数组会替换当前列表和卡片内修改；传入空数组显示空状态，省略时使用四条示例任务与固定演示时钟。",
    },
    {
      name: "onRun",
      description: "点击 Run now 时调用。返回 Promise 或结果时按其状态更新步骤、历史与报告；返回空值则继续本地模拟，并在状态区说明。运行中可点击 Stop 取消。",
    },
    {
      name: "onToggle",
      description: "启用或停用计划时调用。",
    },
    {
      name: "onSave",
      description: "开放任务修改日程时立即提交完整任务；通过自然语言创建任务时以 created: true 提交。创建失败会把错误留在新建区域内。",
    },
    {
      name: "now",
      description: "倒计时、下一次运行和最近运行时间的基准。传入固定值可关闭实时时钟，便于测试和截图。",
    },
    {
      name: "defaultOpenId",
      description: "初始展开的任务 id。",
    },
    {
      name: "title",
      description: "卡片标题和列表可访问名称。",
    },
    {
      name: "loading",
      description: "显示保持最终布局的加载骨架。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "每个任务名都是带 aria-expanded 和 aria-controls 的真实按钮，标题行支持上下方向键、Home 与 End 在任务间移动焦点；点击行内空白区域也能展开。",
    "来源、目的地与模型标记对辅助技术隐藏，并由标题按钮的 aria-describedby 提供完整句子；启停开关使用包含任务名的可访问名称。",
    "最近运行以状态图标加文字呈现；历史刻度只占一个 Tab 停点，左右方向键、Home 与 End 可移动，每个刻度都有包含状态、时间、时长与摘要的标签和 tooltip。",
    "手动运行在计划暂停时仍然可用；运行中的同一按钮变为 Stop，进度线只表达步骤进度，具体步骤使用有序列表并以 aria-current=\"step\" 标出当前项，失败通过 alert 留在任务内。",
    "新建任务的日程、来源与目的地都是带字段和值名称的按钮，选项使用 aria-pressed；Escape 关闭浮层或取消新建并把焦点还给 New routine。",
    "倒计时以可注入的 now 为基准，首次客户端水合前不显示可能不一致的剩余时间；创建、启停、运行、停止与失败使用礼貌状态区播报。",
    "减少动效时移除展开高度、刻度位移、运行光带与文本 shimmer，报告直接显示；所有状态、标签与播报保持不变。",
  ],
} satisfies ItemDocs;
