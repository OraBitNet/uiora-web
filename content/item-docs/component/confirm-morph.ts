import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "label",
      description: "静止状态的标签，例如“删除项目”。",
    },
    {
      name: "icon",
      description: "静止标签前的普通图标。",
    },
    {
      name: "prompt",
      description: "确认时的问题，默认在标签后加问号。",
    },
    {
      name: "confirmLabel / cancelLabel",
      description: "确认与取消按钮的文字。",
      type: "string",
      defaultNote: "\"Delete\" / \"Cancel\"",
    },
    {
      name: "pendingLabel / doneLabel / errorLabel / retryLabel",
      description: "执行中、成功、失败与重试时显示的文字。",
      type: "string",
    },
    {
      name: "undoLabel / undoingLabel",
      description: "Undo 与撤销执行中的文字。",
      type: "string",
      defaultNote: "\"Undo\" / \"Restoring\"",
    },
    {
      name: "tone",
      description: "danger 用于破坏性动作；neutral 用于重要但可逆的动作。静止按钮始终中性。",
    },
    {
      name: "confirmMode",
      description: "确认方式：直接按下、按住或倒计时。",
    },
    {
      name: "holdDuration / countdown",
      description: "按住时长（毫秒）与倒计时秒数。",
      type: "number",
      defaultNote: "1000 / 3",
    },
    {
      name: "onConfirm / onUndo / onCancel",
      description: "确认、撤销与取消回调。返回 Promise 时显示 pending 面；reject 显示错误与重试。",
      type: "() => void | Promise<unknown>",
    },
    {
      name: "state / defaultState / onStateChange",
      description: "受控或非受控状态：idle、confirming、pending、done、error。",
      type: "ConfirmMorphState",
    },
    {
      name: "confirmTimeout / resultTimeout",
      description: "未回答的确认与结果停留时间。悬停会暂停，设为 0 关闭。",
      type: "number",
      defaultNote: "6000 / 5000",
    },
    {
      name: "cancelOnOutsidePress / disabled",
      description: "点击外部是否取消确认，以及是否禁用静止按钮。",
      type: "boolean",
      defaultNote: "true / false",
    },
  ],
  a11y: [
    "打开确认时焦点进入 Confirm，Escape 取消并回到静止按钮。",
    "危险动作用 danger tone；结果面提供 Undo 时，Undo 必须可键盘触发。",
    "pending 与结果状态通过 aria-busy 与可读标签表达，不要只靠颜色。",
  ],
  en: {
    props: {
      label: "The rest-state label, for example “Delete project”.",
      icon: "The ordinary icon before the rest label.",
      prompt: "The question shown at confirmation; by default a question mark is appended to the label.",
      "confirmLabel / cancelLabel": "The text of the confirm and cancel buttons.",
      "pendingLabel / doneLabel / errorLabel / retryLabel": "The text shown while running, on success, on failure and when retrying.",
      "undoLabel / undoingLabel": "The text for Undo and for undo in progress.",
      tone: "danger for destructive actions; neutral for important but reversible actions. The rest button is always neutral.",
      confirmMode: "The confirmation method: press directly, hold, or countdown.",
      "holdDuration / countdown": "The hold duration (ms) and countdown seconds.",
      "onConfirm / onUndo / onCancel": "Confirm, undo and cancel callbacks. Returning a Promise shows the pending face; a rejection shows the error and retry.",
      "state / defaultState / onStateChange": "Controlled or uncontrolled state: idle, confirming, pending, done, error.",
      "confirmTimeout / resultTimeout": "How long an unanswered confirmation and a result stay. Hovering pauses it; set to 0 to disable.",
      "cancelOnOutsidePress / disabled": "Whether clicking outside cancels the confirmation, and whether the rest button is disabled.",
    },
    a11y: [
      "When the confirmation opens, focus moves into Confirm; Escape cancels and returns to the rest button.",
      "Use the danger tone for destructive actions; when the result face offers Undo, Undo must be keyboard-triggerable.",
      "Express pending and result states with aria-busy and readable labels; don't rely on color alone.",
    ],
  },
} satisfies ItemDocs;
