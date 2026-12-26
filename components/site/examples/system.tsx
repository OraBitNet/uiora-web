import demos from "@/content/generated/examples.json";
import type { Example } from "./types";

function crmExampleCode({
  defaultPage,
  defaultSelectedId,
}: {
  defaultPage?: string;
  defaultSelectedId?: string;
} = {}) {
  const pageLine = defaultPage ? `      defaultPage="${defaultPage}"\n` : "";
  const selectedLine = defaultSelectedId
    ? `      defaultSelectedId="${defaultSelectedId}"\n`
    : "";

  return `"use client";

import { useState } from "react";
import CrmContacts, {
  type CrmContact,
} from "@/components/uiora/screen/crm-contacts/crm-contacts";
import {
  sampleContacts,
  sampleOwners,
} from "@/components/uiora/screen/crm-contacts/crm.data";

function useCrmExampleState() {
  const [contacts, setContacts] = useState<CrmContact[]>(sampleContacts);

  return {
    contacts,
    onContactsChange: setContacts,
  };
}

export default function CrmContactsExample() {
  const { contacts, onContactsChange } = useCrmExampleState();

  return (
    <CrmContacts
      contacts={contacts}
      onContactsChange={onContactsChange}
      owners={sampleOwners}
      currentUser="Ryan Sullivan"
      currentUserEmail="ryan@vela.so"
${pageLine}${selectedLine}      workspace="Arc CRM"
    />
  );
}`;
}

export const systemExamples: Record<string, Example[]> = {
  "install-snippet": [
    {
      title: "SDK 快速开始",
      demo: "SdkQuickstart",
      canvas: true,
      code: demos.items["install-snippet"].SdkQuickstart,
    },
  ],
  "crm-contacts": [
    {
      title: "联系人工作区",
      demo: "Default",
      shell: true,
      code: crmExampleCode(),
    },
    {
      title: "公司视图",
      demo: "Companies",
      shell: true,
      code: crmExampleCode({ defaultPage: "companies" }),
    },
    {
      title: "交易视图",
      demo: "Deals",
      shell: true,
      code: crmExampleCode({ defaultPage: "deals" }),
    },
    {
      title: "任务视图",
      demo: "Tasks",
      shell: true,
      code: crmExampleCode({ defaultPage: "tasks" }),
    },
    {
      title: "联系人记录",
      demo: "Record",
      shell: true,
      code: crmExampleCode({
        defaultPage: "people",
        defaultSelectedId: "contact-olivia-bennett",
      }),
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
  "control-center": [
    {
      title: "工作区快捷设置",
      demo: "WorkspaceQuickSettings",
      canvas: true,
      code: demos.items["control-center"].WorkspaceQuickSettings,
    },
  ],
};

