"use client";

import * as React from "react";
import { Input } from "@/registry/uiora/input/input";
import { Textarea } from "@/registry/uiora/textarea/textarea";
import { PasswordField } from "@/registry/uiora/password-field/password-field";
import { PasswordStrength } from "@/registry/uiora/password-strength/password-strength";
import { SearchField } from "@/registry/uiora/search-field/search-field";
import { ExpandingSearch } from "@/registry/uiora/expanding-search/expanding-search";
import { InlineEdit } from "@/registry/uiora/inline-edit/inline-edit";
import { NumberField } from "@/registry/uiora/number-field/number-field";
import { MoneyInput } from "@/registry/uiora/money-input/money-input";
import { PhoneInput } from "@/registry/uiora/phone-input/phone-input";
import { ScrubInput } from "@/registry/uiora/scrub-input/scrub-input";
import { TagInput } from "@/registry/uiora/tag-input/tag-input";
import { MentionInput } from "@/registry/uiora/mention-input/mention-input";
import type { MentionValue } from "@/registry/uiora/mention-input/mention-input";
import {
  ShortcutList,
  ShortcutRecorder,
} from "@/registry/uiora/shortcut-recorder/shortcut-recorder";

import type { Example } from "./types";

const inputCode = `<Input
  label="项目名称"
  value={name}
  onChange={(event) => setName(event.target.value)}
  maxLength={40}
  description={\`还可输入 \${40 - name.length} 个字符\`}
/>`;

const inputErrorCode = `<Input
  label="邮箱"
  defaultValue="linqing@"
  error="请输入完整的邮箱地址"
/>`;

const textareaCode = `<Textarea
  label="项目简介"
  rows={3}
  value={bio}
  maxLength={280}
  onChange={(event) => setBio(event.target.value)}
  description={\`还可以写 \${280 - bio.length} 个字符\`}
/>`;

const passwordFieldCode = `<PasswordField
  label="密码"
  name="password"
  autoComplete="current-password"
  description="至少 8 位，建议混合字母与数字。"
/>`;

const passwordStrengthCode = `<PasswordStrength
  label="新密码"
  name="new-password"
  autoComplete="new-password"
  onValueChange={(_, strength) => setLevel(strength.level)}
/>`;

const searchFieldCode = `<SearchField
  label="搜索成员"
  placeholder="姓名或邮箱"
  value={query}
  onValueChange={setQuery}
/>`;

const expandingSearchCode = `<ExpandingSearch
  label="搜索项目与文档"
  items={items}
  suggestions={recentItems}
  onSelect={(item) => open(item.id)}
/>`;

const inlineEditCode = `<InlineEdit
  as="h2"
  label="项目名称"
  value={name}
  validate={(next) => (next.trim() ? null : "名称不能为空")}
  onSave={saveName}
/>`;

const inlineEditMultilineCode = `<InlineEdit
  as="p"
  variant="body"
  multiline
  label="项目描述"
  value={description}
  onSave={saveDescription}
/>`;

function InputDemo() {
  const [name, setName] = React.useState("季度产品评审");

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <Input
        label="项目名称"
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={40}
        description={`还可输入 ${40 - name.length} 个字符`}
      />
    </div>
  );
}

function TextareaDemo() {
  const [bio, setBio] = React.useState("用一句话描述这个项目的目标。");

  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <Textarea
        label="项目简介"
        rows={3}
        value={bio}
        maxLength={280}
        onChange={(event) => setBio(event.target.value)}
        description={`还可以写 ${280 - bio.length} 个字符`}
      />
    </div>
  );
}

function PasswordFieldDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 320 }}>
      <PasswordField
        label="密码"
        name="password"
        autoComplete="current-password"
        description="至少 8 位，建议混合字母与数字。"
      />
    </div>
  );
}

function PasswordStrengthDemo() {
  const [, setLevel] = React.useState(0);

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <PasswordStrength
        label="新密码"
        name="new-password"
        autoComplete="new-password"
        onValueChange={(_, strength) => setLevel(strength.level)}
      />
    </div>
  );
}

const members = ["林清", "周予安", "陈望", "Alex Rivera"];

function SearchFieldDemo() {
  const [query, setQuery] = React.useState("");
  const results = members.filter((member) => member.includes(query));

  return (
    <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
      <SearchField
        label="搜索成员"
        placeholder="姓名或邮箱"
        value={query}
        onValueChange={setQuery}
      />
      <p className="s-small">
        {query ? `匹配 ${results.length} 位成员` : `共 ${members.length} 位成员`}
      </p>
    </div>
  );
}

const searchItems = [
  {
    id: "registry",
    title: "registry 校验",
    group: "文档",
    meta: "昨天更新",
    keywords: ["字段", "安装"],
  },
  {
    id: "motion",
    title: "动效 token",
    group: "文档",
    meta: "三天前更新",
    keywords: ["spring", "duration"],
  },
  {
    id: "inbox",
    title: "收件箱",
    group: "项目",
    meta: "12 条未读",
  },
  {
    id: "billing",
    title: "账单与用量",
    group: "设置",
    meta: "本月",
  },
];

const recentItems = [
  { id: "inbox", title: "收件箱", group: "最近" },
  { id: "registry", title: "registry 校验", group: "最近" },
];

function ExpandingSearchDemo() {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        maxWidth: 640,
        minHeight: 120,
        alignItems: "flex-start",
        justifyContent: "flex-end",
      }}
    >
      <ExpandingSearch
        label="搜索项目与文档"
        items={searchItems}
        suggestions={recentItems}
        onSelect={() => {}}
      />
    </div>
  );
}

function InlineEditDemo() {
  const [name, setName] = React.useState("季度增长计划");

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <InlineEdit
        as="h2"
        label="项目名称"
        value={name}
        validate={(next) => (next.trim() ? null : "名称不能为空")}
        onSave={async (next) => {
          await new Promise((resolve) => setTimeout(resolve, 700));
          setName(next);
        }}
      />
    </div>
  );
}

function InlineEditMultilineDemo() {
  const [description, setDescription] = React.useState(
    "每周同步一次进度，重点看留存与付费转化。",
  );

  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <InlineEdit
        as="p"
        variant="body"
        multiline
        label="项目描述"
        value={description}
        onSave={(next) => setDescription(next)}
      />
    </div>
  );
}

const numberFieldCode = `<NumberField
  label="团队席位"
  value={seats}
  onValueChange={setSeats}
  min={1}
  max={500}
  suffix=" 人"
  scrub
  description="拖动标签可以连续调整"
/>`;

function NumberFieldDemo() {
  const [seats, setSeats] = React.useState(12);

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <NumberField
        label="团队席位"
        value={seats}
        onValueChange={setSeats}
        min={1}
        max={500}
        suffix=" 人"
        scrub
        description="拖动标签可以连续调整"
      />
    </div>
  );
}

const moneyInputCode = `<MoneyInput
  label="金额"
  value={cents}
  onValueChange={setCents}
  currencies={["CNY", "USD"]}
  defaultCurrency="CNY"
  quickAdd={[10, 50, 100]}
  description="按最小货币单位保存"
/>`;

function MoneyInputDemo() {
  const [cents, setCents] = React.useState<number | null>(1500);

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <MoneyInput
        label="金额"
        value={cents}
        onValueChange={setCents}
        currencies={["CNY", "USD"]}
        defaultCurrency="CNY"
        quickAdd={[10, 50, 100]}
        description="按最小货币单位保存"
      />
    </div>
  );
}

const phoneInputCode = `<PhoneInput
  label="手机号"
  value={phone}
  onValueChange={(value, details) => {
    setPhone(value);
    setValid(details.valid);
  }}
  defaultCountry="CN"
  preferredCountries={["CN", "US", "GB"]}
  description={valid ? "号码格式正确" : "用于接收验证码"}
/>`;

function PhoneInputDemo() {
  const [phone, setPhone] = React.useState("");
  const [valid, setValid] = React.useState(false);

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <PhoneInput
        label="手机号"
        value={phone}
        onValueChange={(value, details) => {
          setPhone(value);
          setValid(details.valid);
        }}
        defaultCountry="CN"
        preferredCountries={["CN", "US", "GB"]}
        description={valid ? "号码格式正确" : "用于接收验证码"}
      />
    </div>
  );
}

const scrubInputCode = `<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
  <ScrubInput
    label="W"
    value={width}
    onValueChange={setWidth}
    min={0}
    max={1200}
    units={["px", "%"]}
    resetValue={240}
  />
  <ScrubInput
    label="不透明度"
    value={opacity}
    onValueChange={setOpacity}
    min={0}
    max={100}
    unit="%"
  />
</div>`;

function ScrubInputDemo() {
  const [width, setWidth] = React.useState(240);
  const [opacity, setOpacity] = React.useState(100);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 8,
        width: "100%",
        maxWidth: 360,
      }}
    >
      <ScrubInput
        label="W"
        value={width}
        onValueChange={setWidth}
        min={0}
        max={1200}
        units={["px", "%"]}
        resetValue={240}
      />
      <ScrubInput
        label="不透明度"
        value={opacity}
        onValueChange={setOpacity}
        min={0}
        max={100}
        unit="%"
      />
    </div>
  );
}

const tagInputCode = `<TagInput
  label="标签"
  value={tags}
  onValueChange={setTags}
  description="按 Enter 或逗号添加"
/>`;

function TagInputDemo() {
  const [tags, setTags] = React.useState(["设计", "动效"]);

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <TagInput
        label="标签"
        value={tags}
        onValueChange={setTags}
        description="按 Enter 或逗号添加"
      />
    </div>
  );
}

const mentionPeople = [
  { id: "lin", name: "林清", role: "产品设计" },
  { id: "zhou", name: "周予安", role: "前端" },
  { id: "alex", name: "Alex Rivera", role: "内容" },
];

const mentionChannels = [
  { id: "design", name: "design", members: 24 },
  { id: "release", name: "release", members: 8 },
];

const mentionInputCode = `<MentionInput
  value={value}
  onChange={setValue}
  people={people}
  channels={channels}
  placeholder="输入 @ 提及成员，# 提及频道"
  minRows={3}
  maxRows={6}
  aria-label="评论"
/>`;

function MentionInputDemo() {
  const [value, setValue] = React.useState<MentionValue>({
    text: "",
    mentions: [],
  });

  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <MentionInput
        value={value}
        onChange={setValue}
        people={mentionPeople}
        channels={mentionChannels}
        placeholder="输入 @ 提及成员，# 提及频道"
        minRows={3}
        maxRows={6}
        aria-label="评论"
      />
    </div>
  );
}

const shortcutRecorderCode = `<ShortcutRecorder
  label="打开命令面板"
  value={shortcut}
  onValueChange={setShortcut}
  bindings={[{ shortcut: "mod+k", label: "搜索" }]}
  description="点击后按下新的组合键"
/>`;

function ShortcutRecorderDemo() {
  const [shortcut, setShortcut] = React.useState<string | null>("mod+shift+k");

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <ShortcutRecorder
        label="打开命令面板"
        value={shortcut}
        onValueChange={setShortcut}
        bindings={[{ shortcut: "mod+k", label: "搜索" }]}
        description="点击后按下新的组合键"
      />
    </div>
  );
}

const shortcutGroups = [
  {
    label: "编辑",
    items: [
      { label: "撤销", shortcut: "mod+z" },
      { label: "重做", shortcut: "mod+shift+z" },
    ],
  },
  {
    label: "导航",
    items: [
      { label: "搜索", shortcut: "mod+k" },
      { label: "命令面板", shortcut: "mod+shift+p" },
    ],
  },
];

const shortcutListCode = `<ShortcutList groups={groups} />`;

function ShortcutListDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <ShortcutList groups={shortcutGroups} />
    </div>
  );
}

export const inputsExamples: Record<string, Example[]> = {
  input: [
    {
      title: "单行输入与实时计数",
      code: inputCode,
      node: <InputDemo />,
    },
    {
      title: "错误提示",
      code: inputErrorCode,
      node: (
        <div style={{ width: "100%", maxWidth: 360 }}>
          <Input
            label="邮箱"
            defaultValue="linqing@"
            error="请输入完整的邮箱地址"
          />
        </div>
      ),
    },
  ],

  textarea: [
    {
      title: "多行输入与字数",
      code: textareaCode,
      node: <TextareaDemo />,
    },
  ],

  "password-field": [
    {
      title: "登录密码",
      code: passwordFieldCode,
      node: <PasswordFieldDemo />,
    },
  ],

  "password-strength": [
    {
      title: "新建密码与强度",
      code: passwordStrengthCode,
      node: <PasswordStrengthDemo />,
    },
  ],

  "search-field": [
    {
      title: "就地过滤",
      code: searchFieldCode,
      node: <SearchFieldDemo />,
    },
  ],

  "expanding-search": [
    {
      title: "页头展开搜索",
      code: expandingSearchCode,
      node: <ExpandingSearchDemo />,
    },
  ],

  "inline-edit": [
    {
      title: "标题就地重命名",
      code: inlineEditCode,
      node: <InlineEditDemo />,
    },
    {
      title: "多行描述",
      code: inlineEditMultilineCode,
      node: <InlineEditMultilineDemo />,
    },
  ],

  "number-field": [
    {
      title: "步进与拖动",
      code: numberFieldCode,
      node: <NumberFieldDemo />,
    },
  ],

  "money-input": [
    {
      title: "金额与快捷加数",
      code: moneyInputCode,
      node: <MoneyInputDemo />,
    },
  ],

  "phone-input": [
    {
      title: "带国家选择的号码",
      code: phoneInputCode,
      node: <PhoneInputDemo />,
    },
  ],

  "scrub-input": [
    {
      title: "属性面板数值",
      code: scrubInputCode,
      node: <ScrubInputDemo />,
    },
  ],

  "tag-input": [
    {
      title: "标签列表",
      code: tagInputCode,
      node: <TagInputDemo />,
    },
  ],

  "mention-input": [
    {
      title: "评论中的提及",
      code: mentionInputCode,
      node: <MentionInputDemo />,
    },
  ],

  "shortcut-recorder": [
    {
      title: "录制组合键",
      code: shortcutRecorderCode,
      node: <ShortcutRecorderDemo />,
    },
    {
      title: "快捷键速查",
      code: shortcutListCode,
      node: <ShortcutListDemo />,
    },
  ],

};
