import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "steps",
      description: "步骤数组 { id, label, description?, error? }；error 会把该步的标记变成警示并替换说明。",
    },
    {
      name: "current",
      description: "进行中的步骤下标；设置为 steps.length 表示整个流程已完成。",
    },
    {
      name: "orientation",
      description: "横向排在内容上方，纵向排在内容侧边。",
    },
    {
      name: "onStepSelect",
      description: "点击或键盘选择已完成步骤时回调；不传则退化为只读指示器。",
    },
    {
      name: "details",
      description: "只显示当前步骤的说明以适配紧凑空间；错误始终显示。",
    },
    {
      name: "compact",
      description: "只显示标记，标签保留给读屏器；横向在窄于 30rem 时自动切换并显示当前步骤标签。",
    },
    {
      name: "label",
      description: "步骤指示器的可访问名称。",
    },
    {
      name: "completeLabel",
      description: "全部完成后播报，并在紧凑说明中显示的文案。",
    },
    {
      name: "className",
      description: "外部类名，与内部样式合并。",
    },
  ],
  a11y: [
    "可交互时每个可达步骤是带 aria-current=\"step\" 的按钮，未到达的步 aria-disabled 并移出 Tab 序列；只读时整组为带 name 的 role=\"group\"。",
    "连接线与标记为装饰并 aria-hidden；当前步骤通过 aria-live=\"polite\" 以「Step N of M」播报，完成后改为 completeLabel。",
    "错误步骤用 role=\"alert\" 呈现错误文案，标记形变为警示图标，不只靠颜色区分。",
    "reduced motion 下标记与连接线瞬移，只保留淡入淡出。",
  ],
  en: {
    props: {
      steps: "Array of steps { id, label, description?, error? }; error turns that step's marker into a warning and replaces the description.",
      current: "Index of the in-progress step; setting it to steps.length means the whole flow is complete.",
      orientation: "Horizontal places it above the content, vertical places it beside the content.",
      onStepSelect: "Called when a completed step is selected by click or keyboard; when omitted, it degrades to a read-only indicator.",
      details: "Show only the current step's description to fit compact spaces; errors are always shown.",
      compact: "Show only markers, keeping labels for screen readers; the horizontal layout switches automatically below 30rem and shows the current step's label.",
      label: "Accessible name for the step indicator.",
      completeLabel: "Text announced when all steps complete and shown in the compact description.",
      className: "External class name merged with internal styles.",
    },
    a11y: [
      "When interactive, each reachable step is a button with aria-current=\"step\", unreached steps are aria-disabled and removed from the tab order; when read-only, the whole group is a role=\"group\" with a name.",
      "Connector lines and markers are decorative and aria-hidden; the current step is announced via aria-live=\"polite\" as “Step N of M”, switching to completeLabel when done.",
      "Error steps present the error text with role=\"alert\", morph the marker into a warning icon, and do not rely on color alone.",
      "Under reduced motion, markers and connectors jump instantly, keeping only fade in/out.",
    ],
  },
} satisfies ItemDocs;
