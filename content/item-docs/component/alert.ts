import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "tone",
      description: "语气决定图标与强调色；danger 会把根节点切换为 alert，其余语气保持 status。",
    },
    {
      name: "title",
      description: "标题行，同时用于推断关闭按钮的可访问名称。",
    },
    {
      name: "children",
      description: "说明内容；文本变化时旧文案淡出、新文案淡入并弹性调整高度，不会跳变。",
    },
    {
      name: "open",
      description: "受控显隐；隐藏时折叠高度并淡出，内容在动画结束后才移出。",
      defaultNote: "true",
    },
    {
      name: "onDismiss",
      description: "显示关闭按钮。非受控时先播放折叠动画，再调用回调；传入 open 后由调用方决定何时隐藏。",
    },
    {
      name: "…rest",
      description: "其余属性透传到根节点，可挂 role、id 或测试属性。",
      type: "HTMLAttributes<HTMLDivElement>",
    },
  ],
  a11y: [
    "默认语气是带 aria-live=\"polite\" 的 status；danger 切换为 alert，读屏器会立即打断播报。",
    "关闭按钮有明确名称，键盘可达；收起时高度与透明度同时过渡，内容在动画结束后才移出。",
    "标题变化采用交叉淡入，旧文案在退出期间 aria-hidden，读屏器只读到当前文本；图标只作视觉提示。",
    "reduced motion 下只做淡入淡出，不再位移、缩放或弹性调整高度。",
  ],
  en: {
    props: {
      tone: "Tone decides the icon and accent color; danger switches the root to alert while the other tones stay status.",
      title: "Title row, also used to infer the accessible name of the close button.",
      children: "Explanation content; when the text changes, the old copy fades out and the new one fades in with a spring height change instead of jumping.",
      open: "Controlled visibility; when hidden it collapses its height and fades out, and the content is removed only after the animation ends.",
      onDismiss: "Shows the close button. When uncontrolled it plays the collapse animation first and then calls back; once open is passed, the caller decides when to hide.",
      "…rest": "Remaining attributes are passed through to the root node, so role, id or test attributes can be attached.",
    },
    a11y: [
      "The default tone is a status with aria-live=\"polite\"; danger becomes an alert so screen readers interrupt and announce it immediately.",
      "The close button has a clear name and is keyboard reachable; on collapse, height and opacity transition together and the content is removed only after the animation ends.",
      "Title changes cross-fade, and the old copy is aria-hidden while it exits so screen readers only read the current text; the icon is a visual cue only.",
      "Under reduced motion only a fade is kept, with no translation, scaling or spring height change.",
    ],
  },
} satisfies ItemDocs;
