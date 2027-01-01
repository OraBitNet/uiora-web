import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "静止状态的触发内容；卡片打开时原位隐藏。",
    },
    {
      name: "title / description",
      description: "卡片标题与说明。",
      type: "ReactNode / ReactNode",
    },
    {
      name: "confirmText",
      description: "要求输入的确认词；大小写与首尾空格不敏感。",
    },
    {
      name: "confirmLabel / cancelLabel",
      description: "确认与取消按钮的文字。",
      type: "string",
      defaultNote: "\"Delete\" / \"Cancel\"",
    },
    {
      name: "pendingLabel / successLabel",
      description: "执行中与成功后的文字。",
      type: "string",
      defaultNote: "\"Deleting\" / \"Deleted\"",
    },
    {
      name: "errorTitle / retryLabel",
      description: "失败标题与重试按钮文字。",
      type: "string",
      defaultNote: "\"That didn't work\" / \"Try again\"",
    },
    {
      name: "tone",
      description: "确认按钮的填充色。",
    },
    {
      name: "onConfirm",
      description: "确认后执行；ctx.setProgress(0..1) 推进进度条，ctx.signal 用于中断。返回 Promise 时进入执行中。",
    },
    {
      name: "onCancel / onDone / onError",
      description: "取消、完成与失败回调。",
      type: "() => void",
    },
    {
      name: "open / defaultOpen / onOpenChange / onPhaseChange",
      description: "受控或非受控的开合与阶段回调：idle、confirming、working、success、error。",
      type: "boolean / boolean / (open: boolean) => void / (phase: ConfirmPopoverPhase) => void",
    },
    {
      name: "align / side / width",
      description: "卡片对齐、优先方向与宽度；空间不足时自动翻转。",
      type: "\"start\" | \"center\" | \"end\" / \"bottom\" | \"top\" | \"auto\" / number",
      defaultNote: "\"start\" / \"auto\" / 320",
    },
    {
      name: "resultDuration / disabled",
      description: "成功后停留的毫秒数与禁用状态。",
      type: "number / boolean",
      defaultNote: "1600 / false",
    },
  ],
  a11y: [
    "触发器带 aria-haspopup=\"dialog\"，打开后卡片以 dialog 语义呈现，焦点移入确认输入框；失败时改为 alertdialog 并把焦点送到重试按钮。",
    "确认需要按提示词前缀输入，进度通过 aria-live 公告，aria-busy 标记执行中；Escape 与外部按下取消。",
    "执行中禁止重复提交，失败信息同时用文字与抖动表达；reduced motion 下抖动改为即时切换。",
  ],
  en: {
    props: {
      children: "The trigger content in the resting state; it is hidden in place while the card is open.",
      "title / description": "The card title and description.",
      confirmText: "The confirmation word the user must type; case and surrounding whitespace are ignored.",
      "confirmLabel / cancelLabel": "Button text for confirm and cancel.",
      "pendingLabel / successLabel": "Text shown while running and after success.",
      "errorTitle / retryLabel": "Failure title and retry button text.",
      tone: "Fill color of the confirm button.",
      onConfirm: "Runs after confirmation; ctx.setProgress(0..1) advances the progress bar and ctx.signal is used for cancellation. Returning a Promise enters the running state.",
      "onCancel / onDone / onError": "Callbacks for cancel, done, and error.",
      "open / defaultOpen / onOpenChange / onPhaseChange": "Controlled or uncontrolled open state and phase callback: idle, confirming, working, success, error.",
      "align / side / width": "Card alignment, preferred direction, and width; it flips automatically when space is tight.",
      "resultDuration / disabled": "Milliseconds to remain after success, and the disabled state.",
    },
    a11y: [
      "The trigger has aria-haspopup=\"dialog\"; when open, the card is presented with dialog semantics and focus moves into the confirmation input; on failure it becomes an alertdialog and focus is sent to the retry button.",
      "Confirmation requires typing the prompt word prefix, progress is announced via aria-live, and aria-busy marks the running state; Escape or an outside press cancels.",
      "Repeated submission is blocked while running, and failures are conveyed with both text and a shake; under reduced motion the shake becomes an immediate switch.",
    ],
  },
} satisfies ItemDocs;
