import type { Example } from "./types";

export const systemExamples: Record<string, Example[]> = {
  "crm-contacts": [{ title: "联系人工作区", demo: "Default", shell: true, code: "import CrmContacts from \"@/components/uiora/screen/crm-contacts/crm-contacts\";\n\nexport default function ContactsPage() {\n  return <CrmContacts />;\n}" }],
  "crm-companies": [{ title: "公司工作区", demo: "Default", shell: true, code: "import CrmCompanies from \"@/components/uiora/screen/crm-companies/crm-companies\";\n\nexport default function CompaniesPage() {\n  return <CrmCompanies />;\n}" }],
  "crm-company-record": [{ title: "公司详情", demo: "Default", shell: true, code: "import CrmCompanyRecord from \"@/components/uiora/screen/crm-company-record/crm-company-record\";\n\nexport default function CompanyPage() {\n  return <CrmCompanyRecord />;\n}" }],
  "crm-deals": [{ title: "交易管线", demo: "Default", shell: true, code: "import CrmDeals from \"@/components/uiora/screen/crm-deals/crm-deals\";\n\nexport default function DealsPage() {\n  return <CrmDeals />;\n}" }],
  "crm-inbox": [{ title: "客户收件箱", demo: "Default", shell: true, code: "import CrmInbox from \"@/components/uiora/screen/crm-inbox/crm-inbox\";\n\nexport default function InboxPage() {\n  return <CrmInbox />;\n}" }],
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
