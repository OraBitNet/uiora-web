import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "goal",
      description: "主代理收到的目标，同时作为卡片标题。",
    },
    {
      name: "plan",
      description: "交给运行钩子的子任务。每个子任务包含 id、标题、指令与可选 workerId。",
    },
    {
      name: "workers",
      description: "按顺序排列的模型泳道。最多四条并排，更多时会堆叠。",
    },
    {
      name: "lead",
      description: "负责规划与汇总的主代理名称与标识。",
    },
    {
      name: "run",
      description: "产生 plan、dispatch、tool、output、usage、error、retry、result、summary 和 done 事件。",
    },
    {
      name: "concurrency / defaultConcurrency / onConcurrencyChange",
      description: "1 到 4 的并发上限；受控或非受控，运行钩子通过 context 实时读取。",
      type: "number",
    },
    {
      name: "autoStart",
      description: "进入视口后自动运行；减少动效时始终需要手动开始。",
    },
    {
      name: "onComplete",
      description: "汇总完成后返回摘要、用量、耗时、加速比与各泳道结果。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
    },
  ],
  a11y: [
    "目标就是卡片标题，主代理、计划与汇总分别是由文字命名的 section，阅读顺序与工作发生的顺序一致。",
    "每条泳道是带 aria-expanded 与 aria-controls 的按钮，名称包含子任务、模型和状态；关闭的记录标记 inert，不进入阅读顺序。",
    "所有泳道状态同时使用图形与文字，包括 waiting、queued、running tool、failed with retry countdown、returned 与 stopped。",
    "规划、派发、错误、重试、返回、汇总和总计通过礼貌状态区播报；默认模拟运行会明确说明。",
    "连接线、脉冲与计划彩点都是视觉副本，对辅助技术隐藏；任务与状态已由泳道标题提供。",
    "减少动效时不会自动开始，并移除脉冲、旋转、流式与高度位移。",
  ],
  en: {
    props: {
      goal: "The goal given to the lead agent, also used as the card heading.",
      plan: "Subtasks passed to the run hook, each with an id, title, instruction, and optional worker id.",
      workers: "Worker lanes in order. Up to four sit side by side; more stack.",
      lead: "Lead agent name and mark shown above the lanes and on the summary.",
      run: "Emits plan, dispatch, tool, output, usage, error, retry, result, summary, and done events.",
      "concurrency / defaultConcurrency / onConcurrencyChange": "Controlled or uncontrolled limit from 1 to 4. The run hook reads the live value from context.",
      autoStart: "Starts when the card enters view. Reduced motion always requires a manual start.",
      onComplete: "Receives summary, usage, timings, speedup, and lane results after a run finishes.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "The goal is the card heading, and the lead, plan, and summary are sections named in text so the reading order follows the work.",
      "Each lane is a button with aria-expanded and aria-controls named by its subtask, model, and state; a closed transcript is inert and leaves the reading order.",
      "Every lane state pairs a shape with words, including waiting, queued, running tool, failed with retry countdown, returned, and stopped.",
      "Planning, dispatch, errors, retries, returned lanes, the summary, and totals are announced in a polite status region, and the default simulation says so.",
      "Connectors, pulses, and plan dots are visual copies hidden from assistive technology because lane titles already carry the information.",
      "With reduced motion no run starts automatically, and pulses, spinners, streaming, and height travel are removed.",
    ],
  },
} satisfies ItemDocs;
