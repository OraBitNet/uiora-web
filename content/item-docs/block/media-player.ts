import type { ItemDocs } from "../types";

export default {
  a11y: [
    "播放器是带 aria-label 的 section；播放、暂停、上一首、下一首与静音按钮都有可读名称，播放状态通过按钮名称变化被感知。",
    "进度与音量是原生 range 滑块，提供 aria-label 与 aria-valuetext（时间或百分比），方向键与 Home/End 可直接调整。",
    "当前曲目在列表按钮上用 aria-current=\"true\" 标记，选中竖条只是视觉补充；曲名与时长始终以文本呈现。",
    "reduced motion 下封面切换、标题出入与播放指示条都改为静态或即时状态。",
  ],
  en: {
    a11y: [
      "The player is a labelled section; play, pause, previous, next, and mute buttons all have readable names, and playback state is exposed through the play/pause label.",
      "Seek and volume are native range inputs with aria-label and aria-valuetext (time or percentage), adjustable with arrow keys plus Home and End.",
      "The current track button is marked with aria-current=\"true\"; the selection rail is decorative and the title and duration always remain visible as text.",
      "Under reduced motion, cover transitions, title swaps, and the playing indicator become static or update instantly.",
    ],
  },
} satisfies ItemDocs;
