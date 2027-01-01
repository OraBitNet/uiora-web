import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "title",
      description: "清单标题。",
    },
    {
      name: "doneTitle",
      description: "全部完成后的标题。",
    },
    {
      name: "steps",
      description: "步骤数组 { id, title, description?, actionLabel?, onAction? }；有 actionLabel 时按钮执行，否则手动勾选。",
    },
    {
      name: "defaultCompleted",
      description: "初始已完成的步骤 id。",
    },
    {
      name: "onCompletedChange",
      description: "已完成集合变化时回调。",
    },
    {
      name: "defaultHidden",
      description: "初始是否折叠为一条进度行。",
    },
    {
      name: "onHiddenChange",
      description: "折叠状态变化时回调。",
    },
    {
      name: "className",
      description: "外部类名，与内部样式合并。",
    },
  ],
  a11y: [
    "清单是带标题的 section；顶部圆环以 role=\"progressbar\" 暴露已完成数与总数，计数也提供隐藏的读屏文本。",
    "每步的勾选是 role=\"checkbox\" 且带 aria-checked 与标题引用；标题按钮用 aria-expanded 与 aria-controls 控制详情面板，面板为带名称的 region。",
    "有动作的步骤按钮在 pending 时 aria-disabled 与 aria-busy，失败用 role=\"alert\" 播报错误并保持展开；状态变化经 role=\"status\" 通报。",
    "已完成步骤折叠进可展开的已完成分组，组内列表有名称；reduced motion 下折叠、勾线与数字都不做位移。",
  ],
  en: {
    props: {
      title: "Checklist title.",
      doneTitle: "Title shown once everything is complete.",
      steps: "Array of steps { id, title, description?, actionLabel?, onAction? }; with actionLabel the button performs the action, otherwise the step is checked manually.",
      defaultCompleted: "IDs of steps completed initially.",
      onCompletedChange: "Called when the completed set changes.",
      defaultHidden: "Whether to start collapsed into a single progress row.",
      onHiddenChange: "Called when the collapsed state changes.",
      className: "External class name merged with internal styles.",
    },
    a11y: [
      "The checklist is a section with a title; the top ring exposes completed and total counts with role=\"progressbar\", and the counts also provide hidden screen-reader text.",
      "Each step's check is role=\"checkbox\" with aria-checked and a title reference; the title button controls the detail panel with aria-expanded and aria-controls, and the panel is a named region.",
      "Action step buttons use aria-disabled and aria-busy while pending, announce errors with role=\"alert\" and stay expanded on failure; state changes are reported via role=\"status\".",
      "Completed steps collapse into an expandable completed group whose inner list has a name; under reduced motion, collapsing, check drawing and digits have no motion.",
    ],
  },
} satisfies ItemDocs;
