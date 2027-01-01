import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "blocks",
      description: "由标题、小标题和段落组成的只读文档块，使用稳定 id。",
    },
    {
      name: "meta",
      description: "标题下方的次要信息，例如负责人和目标日期。",
    },
    {
      name: "edits",
      description: "按顺序播放的 rewrite、insert 与 fix 编辑；设置 run 时忽略。",
    },
    {
      name: "run",
      description: "从真实代理获取编辑。Stop 或卸载时 signal 中止，失败时显示重试。",
    },
    {
      name: "agent",
      description: "代理名称、24px 标识与光标、选区和变更底色使用的颜色。",
    },
    {
      name: "collaborator",
      description: "文档中的人类协作者；null 隐藏第二枚光标。",
    },
    {
      name: "autoPlay",
      description: "进入视口后自动开始播放。",
    },
    {
      name: "loop",
      description: "默认示例会循环；悬停或聚焦卡片时暂停。",
    },
    {
      name: "speed",
      description: "光标移动、流式文本与停顿的速度倍率。",
    },
    {
      name: "onAccept",
      description: "接受全部变更时返回编辑后的文档。",
    },
    {
      name: "onUndo",
      description: "撤销变更时返回原始文档。",
    },
    {
      name: "onPhaseChange",
      description: "在 idle、thinking、editing、review 等阶段变化时调用。",
    },
    {
      name: "simulated",
      description: "模拟运行时在状态播报中说明没有保存内容。",
    },
    {
      name: "className",
      description: "根节点附加样式类名。",
      type: "string",
    },
  ],
  a11y: [
    "礼貌 live region 播报读取、当前编辑、等待审阅、接受、撤销、停止与错误；模拟运行会说明没有保存任何内容。",
    "代理与协作者光标、选区和视觉状态线都是装饰；文档仍由真实的标题与段落组成，编辑过程中设置 aria-busy。",
    "所有终态同时使用图标和文字；审阅栏同时给出待处理变更数量，不只依赖底色。",
    "卡片内焦点或悬停会暂停循环，避免用户刚要按 Accept 时内容重置；Stop 与 Accept 都是普通可聚焦按钮。",
  ],
  en: {
    props: {
      blocks: "Read-only title, heading, and paragraph blocks with stable ids.",
      meta: "Muted line under the title, such as owner and target date.",
      edits: "Rewrite, insert, and fix edits played in order. Ignored when run is set.",
      run: "Fetches edits from a real agent. Stop, rerun, and unmount abort the signal; rejection shows retry.",
      agent: "Agent name, 24px mark, and color used for its cursor, selection, and change tint.",
      collaborator: "Human collaborator shown as a second cursor; null hides it.",
      autoPlay: "Starts a run when the card enters view.",
      loop: "Replays the sample run, pausing while the card is hovered or contains focus.",
      speed: "Playback multiplier for cursor travel, streaming, and pauses.",
      onAccept: "Returns the edited document to persist.",
      onUndo: "Returns the restored document.",
      onPhaseChange: "Fires when the card enters idle, thinking, editing, review, accepted, reverted, stopped, empty, or error.",
      simulated: "Adds a screen-reader note that nothing was saved.",
      className: "Class name appended to the root.",
    },
    a11y: [
      "A polite live region announces reading, the current edit, review readiness, acceptance, undo, stop, and errors; simulated runs state that nothing was saved.",
      "Agent and collaborator cursors, selections, and the visual status line are decorative; the document keeps real headings and paragraphs and sets aria-busy while editing.",
      "Every terminal state pairs an icon with a label, and the review bar names the number of pending changes instead of relying on tint.",
      "Focus inside the card or a hovering pointer pauses the loop, so a person never loses the bar just before accepting; Stop and Accept are ordinary focusable buttons.",
    ],
  },
} satisfies ItemDocs;
