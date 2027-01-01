import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "categories",
      description: "分类：{ id, label, description?, required?, defaultEnabled? }。required 恒为开且不能切换；非必需分类默认关闭。",
    },
    {
      name: "value / defaultValue / onChange",
      description: "受控或非受控选择；null 表示尚未决定。action 为 accept-all、reject-all、save 或 reset。",
      type: "Record<string, boolean> | null / same / (value, { action, updatedAt }) => void",
      defaultNote: "null",
    },
    {
      name: "storageKey / version",
      description: "把选择写入 localStorage 的键；version 变化时重新征询。可用 readCookieConsent 在服务端安全读取。",
      type: "string / string",
      defaultNote: "\"1\"",
    },
    {
      name: "preferencesOpen / defaultPreferencesOpen / onPreferencesOpenChange",
      description: "偏好面板的开合；同一表面在条、面板与悬浮按钮之间弹性变形。",
      type: "boolean / boolean / (open: boolean) => void",
      defaultNote: "false",
    },
    {
      name: "policy / labels",
      description: "政策链接与九处文案覆盖：message、customize、acceptAll、rejectAll、save、preferencesTitle、preferencesDescription、reopen、alwaysOn、close。",
      type: "{ label, href?, onClick? } / Partial<CookieConsentLabels>",
    },
    {
      name: "position / strategy / reopenSide",
      description: "停靠位置与定位方式；absolute 贴最近的定位祖先，适合预览。reopenSide 决定折叠后小按钮所在的角。",
      type: "\"bottom\" | \"bottom-left\" | \"bottom-right\" / \"fixed\" | \"absolute\" / \"left\" | \"right\"",
      defaultNote: "\"bottom\" / \"fixed\"",
    },
    {
      name: "showReopenButton",
      description: "保存选择后保留一个小按钮，方便随时改主意。",
    },
    {
      name: "ref",
      description: "暴露 openPreferences、closePreferences 与 reset，可从页脚的「Cookie 设置」打开或重新征询。",
      type: "Ref<CookieConsentHandle>",
    },
  ],
  a11y: [
    "条与面板都位于带名称的 dialog 语义层；打开偏好面板时焦点移入标题区域，Escape 或关闭按钮返回条上。",
    "必需分类的开关禁用并标注「始终开启」；拒绝与接受在视觉权重与点击次数上对等。",
    "保存后折叠成有名称的悬浮按钮，随时可重新打开；每次切换都用 aria-live 宣布当前已允许的分类数量。",
    "reduced motion 下表面不再位移与缩放，只保留淡入淡出。",
  ],
  en: {
    props: {
      categories: "Categories: { id, label, description?, required?, defaultEnabled? }. required is always on and cannot be toggled; optional categories default to off.",
      "value / defaultValue / onChange": "Controlled or uncontrolled choice; null means not decided yet. action is accept-all, reject-all, save or reset.",
      "storageKey / version": "Key that stores the choice in localStorage; a change of version asks again. Use readCookieConsent to read it safely on the server.",
      "preferencesOpen / defaultPreferencesOpen / onPreferencesOpenChange": "Open state of the preferences panel; the same surface morphs with a spring between the bar, the panel and the floating button.",
      "policy / labels": "Policy link and nine copy overrides: message, customize, acceptAll, rejectAll, save, preferencesTitle, preferencesDescription, reopen, alwaysOn, close.",
      "position / strategy / reopenSide": "Docking position and positioning mode; absolute anchors to the nearest positioned ancestor, which suits previews. reopenSide decides which corner the collapsed button sits in.",
      showReopenButton: "Keeps a small button after the choice is saved so users can change their mind at any time.",
      ref: "Exposes openPreferences, closePreferences and reset, so a footer “Cookie settings” link can open it or ask again.",
    },
    a11y: [
      "The bar and the panel both live in a named dialog layer; opening the preferences panel moves focus into its title area, and Escape or the close button returns to the bar.",
      "Required category switches are disabled and labeled “Always on”; rejecting and accepting are equal in visual weight and number of clicks.",
      "After saving it collapses into a named floating button that can be reopened at any time; each toggle announces the number of allowed categories through aria-live.",
      "Under reduced motion the surface no longer translates or scales, keeping only a fade.",
    ],
  },
} satisfies ItemDocs;
