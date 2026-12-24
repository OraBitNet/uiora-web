import type { Example } from "./types";

export const systemExamples: Record<string, Example[]> = {
  "crm-contacts": [
    {
      title: "联系人工作区",
      demo: "Default",
      shell: true,
      code: `"use client";

import CrmContacts from "@/components/uiora/screen/crm-contacts/crm-contacts";

export default function ContactsPage() {
  return (
    <CrmContacts workspace="Arc CRM" />
  );
}`,
    },
    {
      title: "公司视图",
      demo: "Companies",
      shell: true,
      code: `"use client";

import CrmContacts from "@/components/uiora/screen/crm-contacts/crm-contacts";

export default function CompaniesPage() {
  return (
    <CrmContacts
      defaultPage="companies"
      workspace="Arc CRM"
    />
  );
}`,
    },
    {
      title: "交易视图",
      demo: "Deals",
      shell: true,
      code: `"use client";

import CrmContacts from "@/components/uiora/screen/crm-contacts/crm-contacts";

export default function DealsPage() {
  return (
    <CrmContacts
      defaultPage="deals"
      workspace="Arc CRM"
    />
  );
}`,
    },
    {
      title: "任务视图",
      demo: "Tasks",
      shell: true,
      code: `"use client";

import CrmContacts from "@/components/uiora/screen/crm-contacts/crm-contacts";

export default function TasksPage() {
  return (
    <CrmContacts
      defaultPage="tasks"
      workspace="Arc CRM"
    />
  );
}`,
    },
    {
      title: "联系人记录",
      demo: "Record",
      shell: true,
      code: `"use client";

import CrmContacts from "@/components/uiora/screen/crm-contacts/crm-contacts";

export default function ContactPage() {
  return (
    <CrmContacts defaultSelectedId="contact-olivia-bennett" />
  );
}`,
    },
  ],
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
  "theme-switcher": [
    {
      title: "Reveal：旋转进入",
      demo: "Reveal",
      shell: true,
      code: `<ThemeSwitcher theme={theme} variant="reveal" onThemeChange={onChange} />`,
    },
    {
      title: "Eclipse：滑动进入",
      demo: "Eclipse",
      shell: true,
      code: `<ThemeSwitcher theme={theme} variant="eclipse" onThemeChange={onChange} />`,
    },
    {
      title: "Split：中缝展开",
      demo: "Split",
      shell: true,
      code: `<ThemeSwitcher theme={theme} variant="split" onThemeChange={onChange} />`,
    },
    {
      title: "Rise：升起就位",
      demo: "Rise",
      shell: true,
      code: `<ThemeSwitcher theme={theme} variant="rise" onThemeChange={onChange} />`,
    },
    {
      title: "仅图标",
      demo: "IconOnly",
      shell: true,
      code: `<ThemeSwitcher theme={theme} variant="reveal" iconOnly label="Toggle appearance" onThemeChange={onChange} />`,
    },
  ],
  "slot-text": [
    {
      title: "收入卡片",
      demo: "Revenue",
      shell: true,
      code: `<SlotText value={revenue} format={(v) => '$' + v.toLocaleString('en-US')} announce />`,
    },
    {
      title: "文案切换",
      demo: "Label",
      shell: true,
      code: `<SlotText value={live ? 'Live now' : 'Coming soon'} spins={2} announce />`,
    },
  ],
};

