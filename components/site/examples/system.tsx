"use client";

import type { Example } from "./types";

export const systemExamples: Record<string, Example[]> = {
  "status-dot": [
    {
      title: "每种状态各有形状",
      demo: "Presence",
      shell: true,
      code: `<StatusDot status="online" />`,
    },
    {
      title: "服务健康状态",
      demo: "ServiceHealth",
      shell: true,
      code: `<StatusDot status="degraded" label="Degraded" announce />`,
    },
    {
      title: "切换状态时的形变",
      demo: "Switching",
      shell: true,
      code: `<StatusDot status={status} announce />`,
    },
  ],
  "theme-switch": [
    {
      title: "Reveal：旋转进入",
      demo: "Reveal",
      shell: true,
      code: `<ThemeSwitch theme={theme} variant="reveal" onThemeChange={onChange} />`,
    },
    {
      title: "Eclipse：滑动进入",
      demo: "Eclipse",
      shell: true,
      code: `<ThemeSwitch theme={theme} variant="eclipse" onThemeChange={onChange} />`,
    },
    {
      title: "Split：中缝展开",
      demo: "Split",
      shell: true,
      code: `<ThemeSwitch theme={theme} variant="split" onThemeChange={onChange} />`,
    },
    {
      title: "Rise：升起就位",
      demo: "Rise",
      shell: true,
      code: `<ThemeSwitch theme={theme} variant="rise" onThemeChange={onChange} />`,
    },
    {
      title: "仅图标",
      demo: "IconOnly",
      shell: true,
      code: `<ThemeSwitch theme={theme} variant="reveal" iconOnly label="Toggle appearance" onThemeChange={onChange} />`,
    },
  ],
  "theme-switch-rise": [
    {
      title: "升起就位",
      demo: "Rise",
      shell: true,
      code: `<ThemeSwitchRise theme={theme} onThemeChange={onChange} />`,
    },
  ],
  "theme-switch-split": [
    {
      title: "中缝展开",
      demo: "Split",
      shell: true,
      code: `<ThemeSwitchSplit theme={theme} onThemeChange={onChange} />`,
    },
  ],
  "slot-text": [
    {
      title: "价格滚动",
      demo: "Price",
      shell: true,
      code: `<SlotText value={value} format={(v) => '$' + v.toLocaleString('en-US')} announce />`,
    },
    {
      title: "文案切换",
      demo: "Label",
      shell: true,
      code: `<SlotText value={live ? 'Live now' : 'Coming soon'} spins={2} announce />`,
    },
  ],
};
