"use client";

import * as React from "react";
import {
  Archive,
  Check,
  Copy,
  CreditCard,
  FileText,
  Forward,
  Heart,
  Link2,
  MailOpen,
  PartyPopper,
  Pencil,
  Play,
  Redo2,
  Reply,
  ReplyAll,
  Settings,
  Share2,
  ThumbsUp,
  Trash2,
  Undo2,
  UserRound,
} from "lucide-react";

import { Button } from "@/registry/uiora/button/button";
import { ActionButton } from "@/registry/uiora/action-button/action-button";
import { SplitButton } from "@/registry/uiora/split-button/split-button";
import { ButtonGroup } from "@/registry/uiora/button-group/button-group";
import { FloatingButtonGroup } from "@/registry/uiora/floating-button-group/floating-button-group";
import { ExpandingButtonGroup } from "@/registry/uiora/expanding-button-group/expanding-button-group";
import { CopyButton } from "@/registry/uiora/copy-button/copy-button";
import { ConfirmMorph } from "@/registry/uiora/confirm-morph/confirm-morph";
import { HoldToConfirm } from "@/registry/uiora/hold-to-confirm/hold-to-confirm";
import { ActionSwap } from "@/registry/uiora/action-swap/action-swap";
import { IconMorph } from "@/registry/uiora/icon-morph/icon-morph";
import {
  SwipeActions,
  SwipeActionsRow,
} from "@/registry/uiora/swipe-actions/swipe-actions";
import { Reactions } from "@/registry/uiora/reactions/reactions";
import { DropdownMenu } from "@/registry/uiora/dropdown-menu/dropdown-menu";
import { ContextMenu } from "@/registry/uiora/context-menu/context-menu";
import { UserMenu } from "@/registry/uiora/user-menu/user-menu";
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
import { Select } from "@/registry/uiora/select/select";
import { Combobox } from "@/registry/uiora/combobox/combobox";
import { MultiSelect } from "@/registry/uiora/multi-select/multi-select";
import { MorphSelect } from "@/registry/uiora/morph-select/morph-select";
import { ChipGroup } from "@/registry/uiora/chip-group/chip-group";

import { CodeBlock } from "./code-block";
import { Preview } from "./preview";

interface Example {
  title: string;
  node: React.ReactNode;
  code: string;
  block?: boolean;
}

const buttonVariantsCode = `<div className="s-row">
  <Button>保存更改</Button>
  <Button variant="secondary">预览</Button>
  <Button variant="ghost">取消</Button>
  <Button variant="danger">删除</Button>
</div>`;

const buttonStatesCode = `<Button size="sm" variant="secondary">小</Button>
<Button variant="secondary">中</Button>
<Button size="lg" variant="secondary">大</Button>
<Button loading>保存中</Button>
<Button disabled>不可用</Button>`;

const buttonMorphCode = `<Button variant="secondary" onClick={save}>
  {saved ? "已保存" : "保存草稿"}
</Button>`;

const buttonLinkCode = `<Button asChild>
  <a href="#button">查看组件</a>
</Button>`;

const actionButtonCode = `<ActionButton
  label="发布版本"
  pendingLabel="发布中"
  successLabel="已发布"
  onAction={publish}
/>`;

const splitButtonCode = `<SplitButton
  label="合并"
  actions={actions}
  onClick={merge}
/>`;

const buttonGroupCode = `<ButtonGroup
  label="邮件操作"
  items={items}
  menu={menu}
/>`;

const floatingButtonGroupCode = `<FloatingButtonGroup
  label="画布操作"
  items={items}
  variant="floating"
/>`;

const expandingButtonGroupCode = `<ExpandingButtonGroup
  label="消息操作"
  items={items}
/>`;

const copyButtonCode = `<CopyButton value="npm i uiora" />
<CopyButton value="https://ui.orabit.net" label="复制链接" iconOnly />`;

const confirmMorphCode = `<ConfirmMorph
  label="删除项目"
  prompt="删除这个项目？"
  onConfirm={remove}
  onUndo={restore}
/>`;

const holdToConfirmCode = `<HoldToConfirm label="按住撤销访问" onConfirm={revoke} />`;

const actionSwapCode = `<ActionSwap states={states} />`;

const iconMorphCode = `<IconMorph name="menu" state={on} size={20} />`;

const swipeActionsCode = `<SwipeActions label="收件箱">
  {messages.map((message) => (
    <SwipeActionsRow
      key={message.id}
      label={message.subject}
      leading={[
        {
          label: "未读",
          icon: <MailOpen size={18} />,
          tone: "accent",
          keepRow: true,
          onSelect: markUnread,
        },
      ]}
      trailing={[
        {
          label: "归档",
          icon: <Archive size={18} />,
          tone: "danger",
          onSelect: () => archive(message.id),
        },
      ]}
    >
      <div className="s-swipe-row">
        <span className="s-swipe-title">{message.subject}</span>
        <span className="s-swipe-preview">{message.preview}</span>
      </div>
    </SwipeActionsRow>
  ))}
</SwipeActions>`;

const reactionsCode = `<Reactions
  options={options}
  value={value}
  onValueChange={setValue}
/>`;

const dropdownMenuCode = `<DropdownMenu
  label="操作"
  items={[
    { label: "重命名", icon: <Pencil size={15} />, onSelect: rename },
    { label: "复制", icon: <Copy size={15} />, onSelect: duplicate },
    {
      label: "删除",
      icon: <Trash2 size={15} />,
      destructive: true,
      separatorBefore: true,
      onSelect: remove,
    },
  ]}
/>`;

const contextMenuCode = `<ContextMenu
  label="文件操作"
  items={[
    { id: "copy", label: "复制链接", icon: <Link2 size={15} />, onSelect: copyLink },
    {
      id: "delete",
      label: "删除文件",
      icon: <Trash2 size={15} />,
      destructive: true,
      onSelect: remove,
    },
  ]}
>
  <div className="s-menu-target">
    <FileText size={18} strokeWidth={1.75} aria-hidden="true" />
    <span className="s-menu-target-text">
      <span className="s-swipe-title">季度报告.pdf</span>
      <span className="s-swipe-preview">右键、轻点或按 Shift+F10 打开</span>
    </span>
  </div>
</ContextMenu>`;

const userMenuCode = `<UserMenu
  user={{ name: "林清", email: "linqing@orabit.net", plan: "Pro" }}
  showName
  theme={theme}
  onThemeChange={setTheme}
  items={[
    { label: "个人资料", icon: <UserRound size={16} />, onSelect: openProfile },
    { label: "设置", icon: <Settings size={16} />, keys: ["⌘", ","], onSelect: openSettings },
    { label: "账单", icon: <CreditCard size={16} />, onSelect: openBilling },
  ]}
  onSignOut={signOut}
/>`;

const splitActions = [
  { label: "压缩合并", onSelect: () => {} },
  { label: "变基合并", onSelect: () => {} },
  { label: "创建合并提交", onSelect: () => {} },
];

const groupItems = [
  { id: "reply", label: "回复", icon: <Reply size={15} />, onSelect: () => {} },
  {
    id: "reply-all",
    label: "全部回复",
    icon: <ReplyAll size={15} />,
    onSelect: () => {},
  },
  {
    id: "forward",
    label: "转发",
    icon: <Forward size={15} />,
    onSelect: () => {},
  },
];

const groupMenu = {
  label: "更多操作",
  items: [
    { id: "archive", label: "归档" },
    { id: "delete", label: "删除", destructive: true },
  ],
};

const floatingItems = [
  { id: "undo", label: "撤销", icon: <Undo2 size={16} />, iconOnly: true },
  { id: "redo", label: "重做", icon: <Redo2 size={16} />, iconOnly: true },
  { type: "separator" as const, id: "cluster" },
  { id: "share", label: "分享", icon: <Share2 size={16} />, iconOnly: true },
  {
    id: "present",
    label: "演示",
    icon: <Play size={16} />,
    iconOnly: true,
    pressed: true,
  },
];

const expandingItems = [
  {
    id: "archive",
    label: "归档",
    icon: <Archive size={15} />,
    doneLabel: "已归档",
    onSelect: async () => {
      await new Promise((resolve) => setTimeout(resolve, 700));
    },
  },
  {
    id: "copy",
    label: "复制链接",
    icon: <Link2 size={15} />,
    doneLabel: "已复制",
    onSelect: () => true,
  },
  {
    id: "delete",
    label: "删除",
    icon: <Trash2 size={15} />,
    tone: "danger" as const,
  },
];

const swapStates = [
  { id: "idle", label: "关注", icon: <Heart size={14} /> },
  {
    id: "following",
    label: "已关注",
    icon: <Check size={14} />,
    tone: "accent" as const,
  },
];

const morphIcons = [
  { name: "menu", label: "菜单" },
  { name: "play", label: "播放" },
  { name: "plus", label: "添加" },
  { name: "copy", label: "复制" },
  { name: "theme", label: "主题" },
  { name: "chevron", label: "展开" },
  { name: "bell", label: "通知" },
  { name: "heart", label: "喜欢" },
] as const;

function MorphButtonDemo() {
  const [saved, setSaved] = React.useState(false);

  return (
    <Button
      variant="secondary"
      onClick={() => {
        setSaved(true);
        window.setTimeout(() => setSaved(false), 1800);
      }}
    >
      {saved ? "已保存" : "保存草稿"}
    </Button>
  );
}

function IconMorphDemo() {
  const [states, setStates] = React.useState<Record<string, boolean>>({});

  return (
    <div className="s-row">
      {morphIcons.map((item) => (
        <button
          key={item.name}
          type="button"
          className="s-icon-button"
          aria-label={item.label}
          aria-pressed={states[item.name] ?? false}
          onClick={() =>
            setStates((current) => ({
              ...current,
              [item.name]: !current[item.name],
            }))
          }
        >
          <IconMorph name={item.name} state={states[item.name] ?? false} />
        </button>
      ))}
    </div>
  );
}

const inboxMessages = [
  {
    id: "review",
    subject: "设计评审改到下周二",
    preview: "两处间距需要再对齐，其余部分可以直接进入实现。",
  },
  {
    id: "registry",
    subject: "registry 校验通过",
    preview: "typecheck、lint 与安装冒烟全部通过。",
  },
  {
    id: "motion",
    subject: "动效 token 已合入",
    preview: "duration 与 ease 现在覆盖全部按钮族组件。",
  },
];

function SwipeActionsDemo() {
  const [messages, setMessages] = React.useState(inboxMessages);

  return (
    <div style={{ width: "100%", maxWidth: 480 }}>
      <SwipeActions label="收件箱">
        {messages.map((message) => (
          <SwipeActionsRow
            key={message.id}
            label={message.subject}
            leading={[
              {
                label: "未读",
                icon: <MailOpen size={18} strokeWidth={1.75} />,
                tone: "accent",
                keepRow: true,
                onSelect: () => {},
              },
            ]}
            trailing={[
              {
                label: "归档",
                icon: <Archive size={18} strokeWidth={1.75} />,
                tone: "danger",
                onSelect: () =>
                  setMessages((all) =>
                    all.filter((item) => item.id !== message.id),
                  ),
              },
            ]}
          >
            <div className="s-swipe-row">
              <span className="s-swipe-title">{message.subject}</span>
              <span className="s-swipe-preview">{message.preview}</span>
            </div>
          </SwipeActionsRow>
        ))}
      </SwipeActions>
    </div>
  );
}

const reactionOptions = [
  { id: "helpful", label: "有帮助", icon: ThumbsUp },
  { id: "love", label: "喜欢", icon: Heart },
  { id: "celebrate", label: "庆祝", icon: PartyPopper },
];

const initialReactions = [
  { id: "helpful", count: 4, reacted: false },
  { id: "love", count: 2, reacted: true },
];

function ReactionsDemo() {
  const [value, setValue] = React.useState(initialReactions);

  return (
    <Reactions options={reactionOptions} value={value} onValueChange={setValue} />
  );
}

const dropdownActions = [
  {
    label: "重命名",
    icon: <Pencil size={15} strokeWidth={1.75} />,
    onSelect: () => {},
  },
  {
    label: "复制",
    icon: <Copy size={15} strokeWidth={1.75} />,
    onSelect: () => {},
  },
  {
    label: "删除",
    icon: <Trash2 size={15} strokeWidth={1.75} />,
    destructive: true,
    separatorBefore: true,
    onSelect: () => {},
  },
];

const contextItems = [
  {
    id: "copy",
    label: "复制链接",
    icon: <Link2 size={15} strokeWidth={1.75} />,
    onSelect: () => {},
  },
  {
    id: "delete",
    label: "删除文件",
    icon: <Trash2 size={15} strokeWidth={1.75} />,
    destructive: true,
    onSelect: () => {},
  },
];

const accountItems = [
  {
    label: "个人资料",
    icon: <UserRound size={16} strokeWidth={1.75} />,
    onSelect: () => {},
  },
  {
    label: "设置",
    icon: <Settings size={16} strokeWidth={1.75} />,
    keys: ["⌘", ","],
    onSelect: () => {},
  },
  {
    label: "账单",
    icon: <CreditCard size={16} strokeWidth={1.75} />,
    onSelect: () => {},
  },
];

function UserMenuDemo() {
  const [theme, setTheme] = React.useState<"light" | "dark" | "system">("system");

  return (
    <UserMenu
      user={{ name: "林清", email: "linqing@orabit.net", plan: "Pro" }}
      showName
      theme={theme}
      onThemeChange={setTheme}
      items={accountItems}
      onSignOut={async () => {
        await new Promise((resolve) => setTimeout(resolve, 800));
      }}
    />
  );
}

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

const selectOptions = [
  { value: "cn", label: "中国" },
  { value: "us", label: "美国" },
  { value: "eu", label: "欧洲" },
  { value: "ap", label: "亚太（暂不可用）", disabled: true },
];

const selectCode = `<Select
  label="地区"
  value={region}
  onValueChange={setRegion}
  options={options}
  description="影响结算货币与合规提示"
/>`;

function SelectDemo() {
  const [region, setRegion] = React.useState("cn");

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <Select
        label="地区"
        value={region}
        onValueChange={setRegion}
        options={selectOptions}
        description="影响结算货币与合规提示"
      />
    </div>
  );
}

const comboboxOptions = [
  { value: "shanghai", label: "上海", keywords: ["china", "asia"] },
  { value: "tokyo", label: "东京", keywords: ["japan", "asia"] },
  { value: "singapore", label: "新加坡", keywords: ["asia"] },
  { value: "berlin", label: "柏林", keywords: ["germany", "europe"] },
  { value: "london", label: "伦敦", keywords: ["uk", "europe"] },
  { value: "new-york", label: "纽约", keywords: ["us", "america"] },
];

const comboboxCode = `<Combobox
  label="时区"
  value={zone}
  onValueChange={setZone}
  options={options}
  description="输入城市或缩写筛选"
/>`;

function ComboboxDemo() {
  const [zone, setZone] = React.useState("shanghai");

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <Combobox
        label="时区"
        value={zone}
        onValueChange={setZone}
        options={comboboxOptions}
        description="输入城市或缩写筛选"
      />
    </div>
  );
}

const multiSelectOptions = [
  { value: "bug", label: "缺陷" },
  { value: "feature", label: "功能" },
  { value: "docs", label: "文档" },
  { value: "design", label: "设计" },
  { value: "infra", label: "基础设施" },
];

const multiSelectCode = `<MultiSelect
  label="标签"
  value={labels}
  onValueChange={setLabels}
  options={options}
  maxVisible={2}
  description="超出部分收进 +N"
/>`;

function MultiSelectDemo() {
  const [labels, setLabels] = React.useState(["bug", "docs"]);

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <MultiSelect
        label="标签"
        value={labels}
        onValueChange={setLabels}
        options={multiSelectOptions}
        maxVisible={2}
        description="超出部分收进 +N"
      />
    </div>
  );
}

const morphSelectItems = [
  {
    label: "亚洲",
    options: [
      { value: "asia/shanghai", label: "上海", meta: "UTC+8", keywords: "中国" },
      { value: "asia/tokyo", label: "东京", meta: "UTC+9" },
      { value: "asia/singapore", label: "新加坡", meta: "UTC+8" },
    ],
  },
  {
    label: "欧洲",
    options: [
      { value: "europe/london", label: "伦敦", meta: "UTC+0" },
      { value: "europe/berlin", label: "柏林", meta: "UTC+1" },
      { value: "europe/zurich", label: "苏黎世", meta: "UTC+1", keywords: "switzerland" },
    ],
  },
];

const morphSelectCode = `<MorphSelect
  label="时区"
  name="timezone"
  value={zone}
  onValueChange={setZone}
  items={items}
/>`;

function MorphSelectDemo() {
  const [zone, setZone] = React.useState<string | null>("asia/shanghai");

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <MorphSelect
        label="时区"
        name="timezone"
        value={zone}
        onValueChange={setZone}
        items={morphSelectItems}
      />
    </div>
  );
}

const chipGroupOptions = [
  { value: "design", label: "设计" },
  { value: "motion", label: "动效" },
  { value: "code", label: "代码" },
  { value: "research", label: "调研" },
  { value: "writing", label: "写作" },
  { value: "ops", label: "运营" },
];

const chipGroupCode = `<ChipGroup
  label="主题"
  value={topics}
  onValueChange={setTopics}
  options={options}
  maxVisible={4}
/>`;

function ChipGroupDemo() {
  const [topics, setTopics] = React.useState(["design", "motion"]);

  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <ChipGroup
        label="主题"
        value={topics}
        onValueChange={setTopics}
        options={chipGroupOptions}
        maxVisible={4}
      />
    </div>
  );
}

const chipStatusOptions = [
  { value: "draft", label: "草稿" },
  { value: "published", label: "已发布" },
  { value: "archived", label: "已归档" },
];

const chipGroupSingleCode = `<ChipGroup
  label="状态"
  value={status}
  onValueChange={setStatus}
  options={options}
  multiple={false}
/>`;

function ChipGroupSingleDemo() {
  const [status, setStatus] = React.useState(["published"]);

  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <ChipGroup
        label="状态"
        value={status}
        onValueChange={setStatus}
        options={chipStatusOptions}
        multiple={false}
      />
    </div>
  );
}

const EXAMPLES: Record<string, Example[]> = {
  button: [
    {
      title: "变体",
      code: buttonVariantsCode,
      node: (
        <div className="s-row">
          <Button>保存更改</Button>
          <Button variant="secondary">预览</Button>
          <Button variant="ghost">取消</Button>
          <Button variant="danger">删除</Button>
        </div>
      ),
    },
    {
      title: "尺寸与状态",
      code: buttonStatesCode,
      node: (
        <div className="s-row">
          <Button size="sm" variant="secondary">
            小
          </Button>
          <Button variant="secondary">中</Button>
          <Button size="lg" variant="secondary">
            大
          </Button>
          <Button loading>保存中</Button>
          <Button disabled>不可用</Button>
        </div>
      ),
    },
    {
      title: "标签形变",
      code: buttonMorphCode,
      node: <MorphButtonDemo />,
    },
    {
      title: "作为链接",
      code: buttonLinkCode,
      node: (
        <Button asChild>
          <a href="#button">查看组件</a>
        </Button>
      ),
    },
  ],

  "action-button": [
    {
      title: "异步动作",
      code: actionButtonCode,
      node: (
        <ActionButton
          label="发布版本"
          pendingLabel="发布中"
          successLabel="已发布"
          onAction={async () => {
            await new Promise((resolve) => setTimeout(resolve, 900));
          }}
        />
      ),
    },
  ],

  "split-button": [
    {
      title: "主操作与变体",
      code: splitButtonCode,
      node: (
        <SplitButton
          label="合并"
          actions={splitActions}
          onClick={() => {}}
        />
      ),
    },
  ],

  "button-group": [
    {
      title: "相关动作",
      code: buttonGroupCode,
      node: (
        <ButtonGroup
          label="邮件操作"
          items={groupItems}
          menu={groupMenu}
        />
      ),
    },
  ],

  "floating-button-group": [
    {
      title: "浮动工具条",
      code: floatingButtonGroupCode,
      node: (
        <FloatingButtonGroup
          label="画布操作"
          items={floatingItems}
          variant="floating"
        />
      ),
    },
  ],

  "expanding-button-group": [
    {
      title: "紧凑操作条",
      code: expandingButtonGroupCode,
      node: (
        <ExpandingButtonGroup label="消息操作" items={expandingItems} />
      ),
    },
  ],

  "copy-button": [
    {
      title: "复制并在原位确认",
      code: copyButtonCode,
      node: (
        <div className="s-row">
          <CopyButton value="npm i uiora" />
          <CopyButton value="https://ui.orabit.net" label="复制链接" iconOnly />
        </div>
      ),
    },
  ],

  "confirm-morph": [
    {
      title: "删除并提供撤销",
      code: confirmMorphCode,
      node: (
        <ConfirmMorph
          label="删除项目"
          prompt="删除这个项目？"
          onConfirm={async () => {
            await new Promise((resolve) => setTimeout(resolve, 800));
          }}
          onUndo={async () => {
            await new Promise((resolve) => setTimeout(resolve, 600));
          }}
        />
      ),
    },
  ],

  "hold-to-confirm": [
    {
      title: "按住确认",
      code: holdToConfirmCode,
      node: (
        <HoldToConfirm label="按住撤销访问" onConfirm={() => {}} />
      ),
    },
  ],

  "action-swap": [
    {
      title: "长期状态切换",
      code: actionSwapCode,
      node: <ActionSwap states={swapStates} />,
    },
  ],

  "icon-morph": [
    {
      title: "八个双状态图标",
      code: iconMorphCode,
      node: <IconMorphDemo />,
    },
  ],

  "swipe-actions": [
    {
      title: "滑动露出操作",
      code: swipeActionsCode,
      node: <SwipeActionsDemo />,
    },
  ],

  reactions: [
    {
      title: "带计数的回应",
      code: reactionsCode,
      node: <ReactionsDemo />,
    },
  ],

  "dropdown-menu": [
    {
      title: "触发器上的动作列表",
      code: dropdownMenuCode,
      node: <DropdownMenu label="操作" items={dropdownActions} />,
    },
  ],

  "context-menu": [
    {
      title: "右键与键盘打开",
      code: contextMenuCode,
      node: (
        <ContextMenu label="文件操作" items={contextItems}>
          <div className="s-menu-target">
            <FileText size={18} strokeWidth={1.75} aria-hidden="true" />
            <span className="s-menu-target-text">
              <span className="s-swipe-title">季度报告.pdf</span>
              <span className="s-swipe-preview">
                右键、轻点或按 Shift+F10 打开
              </span>
            </span>
          </div>
        </ContextMenu>
      ),
    },
  ],

  "user-menu": [
    {
      title: "头像后的账户入口",
      code: userMenuCode,
      node: <UserMenuDemo />,
    },
  ],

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

  select: [
    {
      title: "带说明的地区选择",
      code: selectCode,
      node: <SelectDemo />,
    },
  ],

  combobox: [
    {
      title: "可搜索的时区",
      code: comboboxCode,
      node: <ComboboxDemo />,
    },
  ],

  "multi-select": [
    {
      title: "多标签字段",
      code: multiSelectCode,
      node: <MultiSelectDemo />,
    },
  ],

  "morph-select": [
    {
      title: "分组的时区",
      code: morphSelectCode,
      node: <MorphSelectDemo />,
    },
  ],

  "chip-group": [
    {
      title: "多选筛选",
      code: chipGroupCode,
      node: <ChipGroupDemo />,
    },
    {
      title: "单一状态",
      code: chipGroupSingleCode,
      node: <ChipGroupSingleDemo />,
    },
  ],
};

export function Examples({ slug }: { slug: string }) {
  const examples = EXAMPLES[slug];

  if (!examples) {
    return null;
  }

  return (
    <div className="s-stack">
      {examples.map((example) => (
        <div key={example.title} className="s-stack-tight">
          <h2 className="s-h3">{example.title}</h2>
          <div>
            <Preview block={example.block}>{example.node}</Preview>
            <CodeBlock code={example.code} />
          </div>
        </div>
      ))}
    </div>
  );
}
