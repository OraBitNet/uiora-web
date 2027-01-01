import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "run",
      description: "标题、代理、区间、交接、时长与开始时间。",
    },
    {
      name: "agents",
      description: "覆盖 run.agents；第一行作为编排者。",
    },
    {
      name: "spans",
      description: "覆盖 run.spans；开放区间在实时或回放中增长。",
    },
    {
      name: "handoffs",
      description: "覆盖 run.handoffs，描述工作在各代理之间的流转时间。",
    },
    {
      name: "title",
      description: "标题；省略时使用 run.title。",
    },
    {
      name: "autoPlay",
      description: "是否从零自动回放；默认示例开启，外部数据默认完成。",
    },
    {
      name: "speed",
      description: "初始回放倍率。",
      defaultNote: "1",
    },
    {
      name: "speeds",
      description: "速度控制可循环的倍率。",
    },
    {
      name: "live",
      description: "跟随进行中的运行并隐藏回放控制。",
    },
    {
      name: "onSpanSelect",
      description: "固定或取消固定区间时调用。",
    },
    {
      name: "onComplete",
      description: "每次回放结束或实时运行结束时调用一次。",
    },
    {
      name: "loading",
      description: "显示加载状态。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "每个区间都是带 aria-pressed 的按钮，可访问名称包含代理、类型、工具、失败或重试、活动、时间范围和 Token；固定后只突出相关代理与交接路径。",
    "同一代理行一次只保留一个 Tab 停点。方向键在当前行移动，上下方向键跳到相邻代理行的最近区间，Home 与 End 到达行首和行尾，Escape 取消固定。",
    "时间轴视觉图后提供完整表格副本，列出代理、活动、开始时间、时长和状态，使时间位置也能被读屏理解。",
    "失败与重试同时使用图标、状态和详情文字；思考、工具与等待区间不只靠填充或纹理区分。",
    "时间轴是可拖动的滑块：方向键每次移动半秒，Shift 与 Page Up / Page Down 每次移动五秒，Home 与 End 跳到起点和终点；播放、暂停、重启和速度按钮都有明确名称，实时模式会隐藏无意义的回放控制。",
    "悬停或聚焦只预览详情，单击才固定选择，确保键盘不会因短暂焦点变化丢失上下文。",
    "减少动效时自动回放改为完成状态并等待用户主动播放，只移除高光、交接绘制、详情卡位移与状态交叉淡入。",
  ],
} satisfies ItemDocs;
