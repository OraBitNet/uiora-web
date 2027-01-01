import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "keys",
      description: "快捷键，写作 \"mod+shift+p\" 或 [\"mod\", \"enter\"]。mod 在 Apple 平台读作 ⌘，其余平台读作 Ctrl。",
    },
    {
      name: "children",
      description: "keys 未设置时的单个自定义键帽，例如 <Kbd>Esc</Kbd>；纯字符串也能配合 listen 使用。",
    },
    {
      name: "size",
      description: "键帽高度 18 / 22 / 28px。正文中用 sm，菜单和列表用 md，醒目提示用 lg。",
    },
    {
      name: "platform",
      description: "绘制哪种平台的符号。auto 在注水后按访客平台校正，避免闪烁。",
    },
    {
      name: "listen",
      description: "页面上任意位置按住对应键时按下每个键帽；输入框、可编辑区域与组合输入中不接管。",
    },
    {
      name: "pressed",
      description: "按下全部键帽，例如点击触发同一动作后保持 150ms。",
    },
    {
      name: "onTrigger",
      description: "listen 开启时完整快捷键匹配即调用；浏览器默认行为被阻止，按键重复会被忽略。",
    },
    {
      name: "...props",
      description: "其余属性透传给根节点。",
    },
  ],
  a11y: [
    "每个快捷键由两层 kbd 组成：外层给出完整的可见组合（例如 ⌘K），内层为每个键帽提供独立的语义单元；完整组合同时作为可访问名称，避免读屏逐个符号拼读。",
    "开启 listen 时在 window 上监听 keydown 与 keyup，焦点处于输入框、可编辑区域、组合输入或禁用控件时不接管按键。",
    "按住修饰键会点亮对应键帽；Apple 平台松开 Command 后保留 170ms，避免切窗时按键状态卡住；blur 与页面隐藏时立即清空。",
    "onTrigger 匹配成功会阻止浏览器默认行为并忽略自动重复；键帽的按压与回弹在 reduced motion 下变为即时切换。",
  ],
  en: {
    props: {
      keys: "Shortcut written as \"mod+shift+p\" or [\"mod\", \"enter\"]. mod reads as ⌘ on Apple platforms and Ctrl elsewhere.",
      children: "A single custom keycap when keys is not set, such as <Kbd>Esc</Kbd>; a plain string also works together with listen.",
      size: "Keycap height 18 / 22 / 28px. Use sm in body text, md in menus and lists, and lg for prominent hints.",
      platform: "Which platform's symbols to draw. auto corrects to the visitor's platform after hydration, avoiding flicker.",
      listen: "Presses every keycap while the matching keys are held anywhere on the page; not taken over inside inputs, editable areas or IME composition.",
      pressed: "Presses all keycaps, for example holding them for 150ms after a click triggers the same action.",
      onTrigger: "Called when listen is on and the full shortcut matches; the browser default is prevented and key repeats are ignored.",
      "...props": "Remaining attributes are passed through to the root node.",
    },
    a11y: [
      "Each shortcut is built from two kbd layers: the outer one gives the visible full combination (for example ⌘K) and the inner one gives each keycap its own semantic unit; the full combination is also the accessible name, so screen readers do not spell out symbols one by one.",
      "With listen on, keydown and keyup are listened for on window and not taken over while focus is in an input, an editable area, IME composition or a disabled control.",
      "Holding a modifier lights up the matching keycap; on Apple platforms Command stays lit for 170ms after release so the state does not stick when switching windows; blur and a hidden page clear it immediately.",
      "A successful onTrigger match prevents the browser default and ignores auto-repeat; keycap press and release become instant switches under reduced motion.",
    ],
  },
} satisfies ItemDocs;
