"use client";

import * as React from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Archive,
  Armchair,
  BedDouble,
  Bold,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock,
  Coffee,
  Copy,
  CreditCard,
  FileText,
  Forward,
  Heart,
  Italic,
  Link2,
  MailOpen,
  PartyPopper,
  Pencil,
  Play,
  Redo2,
  Reply,
  ReplyAll,
  Repeat,
  Settings,
  Share2,
  SmilePlus,
  SendHorizontal,
  Star,
  Sun,
  ThumbsUp,
  Trash2,
  Underline,
  Undo2,
  UserMinus,
  UserRound,
  Waves,
  Zap,
} from "lucide-react";
import * as Popover from "@radix-ui/react-popover";
import { motion } from "motion/react";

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
import { Switch } from "@/registry/uiora/switch/switch";
import { Checkbox } from "@/registry/uiora/checkbox/checkbox";
import { RadioGroup } from "@/registry/uiora/radio-group/radio-group";
import { RadioCards } from "@/registry/uiora/radio-cards/radio-cards";
import { SegmentedControl } from "@/registry/uiora/segmented-control/segmented-control";
import { Rating } from "@/registry/uiora/rating/rating";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/uiora/toggle-group/toggle-group";
import {
  BillingPrice,
  BillingToggle,
} from "@/registry/uiora/billing-toggle/billing-toggle";
import { Slider } from "@/registry/uiora/slider/slider";
import { ElasticSlider } from "@/registry/uiora/elastic-slider/elastic-slider";
import { RangeHistogramSlider } from "@/registry/uiora/range-histogram-slider/range-histogram-slider";
import { RulerSlider } from "@/registry/uiora/ruler-slider/ruler-slider";
import { WindowRange } from "@/registry/uiora/window-range/window-range";
import { LensRange } from "@/registry/uiora/lens-range/lens-range";
import { Calendar } from "@/registry/uiora/calendar/calendar";
import { DatePicker } from "@/registry/uiora/date-picker/date-picker";
import {
  DateRangePicker,
  type DateRange,
} from "@/registry/uiora/date-range-picker/date-range-picker";
import { TimePicker } from "@/registry/uiora/time-picker/time-picker";
import { ColorPicker } from "@/registry/uiora/color-picker/color-picker";
import {
  EmojiPicker,
  type EmojiSelection,
} from "@/registry/uiora/emoji-picker/emoji-picker";
import {
  RichTextEditor,
  type RichTextEditorHandle,
  type RichTextValue,
} from "@/registry/uiora/rich-text-editor/rich-text-editor";
import {
  SignaturePad,
  type InkStroke,
} from "@/registry/uiora/signature-pad/signature-pad";
import {
  FileDropzone,
  type FileDropzoneItem,
  type FileDropzoneUploadOptions,
} from "@/registry/uiora/file-dropzone/file-dropzone";
import { AvatarUpload } from "@/registry/uiora/avatar-upload/avatar-upload";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/uiora/tabs/tabs";
import { Breadcrumb } from "@/registry/uiora/breadcrumb/breadcrumb";
import { Pagination } from "@/registry/uiora/pagination/pagination";
import {
  MegaMenuMorph,
  type MegaMenuItem,
} from "@/registry/uiora/mega-menu-morph/mega-menu-morph";
import {
  TocProgress,
  type TocProgressItem,
} from "@/registry/uiora/toc-progress/toc-progress";

import { Accordion } from "@/registry/uiora/accordion/accordion";
import { ExpandableCard } from "@/registry/uiora/expandable-card/expandable-card";
import { ExpandableText } from "@/registry/uiora/expandable-text/expandable-text";
import {
  ResizablePanel,
  ResizablePanels,
} from "@/registry/uiora/resizable-panels/resizable-panels";
import { ScrollArea } from "@/registry/uiora/scroll-area/scroll-area";
import type { ScrollAreaEdges } from "@/registry/uiora/scroll-area/scroll-area";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/registry/uiora/dialog/dialog";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/registry/uiora/drawer/drawer";
import { BottomSheet, BottomSheetClose } from "@/registry/uiora/bottom-sheet/bottom-sheet";
import {
  Popover as PopoverPanel,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/uiora/popover/popover";
import { HoverCard, HoverCardProfile } from "@/registry/uiora/hover-card/hover-card";
import { Tooltip } from "@/registry/uiora/tooltip/tooltip";
import { ConfirmPopover } from "@/registry/uiora/confirm-popover/confirm-popover";
import { ShareAccess } from "@/registry/uiora/share-access/share-access";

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

const switchCode = `<Switch label="产品更新" checked={updates} onCheckedChange={setUpdates} />
<Switch label="安全提醒" checked={security} onCheckedChange={setSecurity} />
<Switch label="每周摘要" checked={digest} onCheckedChange={setDigest} />
<Switch label="短信通知（暂不可用）" disabled />`;

function SwitchDemo() {
  const [updates, setUpdates] = React.useState(true);
  const [security, setSecurity] = React.useState(true);
  const [digest, setDigest] = React.useState(false);

  return (
    <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
      <Switch label="产品更新" checked={updates} onCheckedChange={setUpdates} />
      <Switch label="安全提醒" checked={security} onCheckedChange={setSecurity} />
      <Switch label="每周摘要" checked={digest} onCheckedChange={setDigest} />
      <Switch label="短信通知（暂不可用）" disabled />
    </div>
  );
}

const checkboxCode = `<Checkbox label="包含归档项目" defaultChecked />
<Checkbox label="全选" checked="indeterminate" description="3 项中已选 2 项" />
<Checkbox label="发送邮件通知" description="仅在有人提到你时通知" />
<Checkbox label="同步到团队空间" disabled />`;

function CheckboxDemo() {
  return (
    <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
      <Checkbox label="包含归档项目" defaultChecked />
      <Checkbox
        label="全选"
        checked="indeterminate"
        description="3 项中已选 2 项"
      />
      <Checkbox label="发送邮件通知" description="仅在有人提到你时通知" />
      <Checkbox label="同步到团队空间" disabled />
    </div>
  );
}

const radioGroupOptions = [
  { value: "starter", label: "入门", description: "5 名成员，10 GB 存储" },
  { value: "team", label: "团队", description: "20 名成员，100 GB 存储" },
  { value: "scale", label: "规模", description: "不限成员，按用量计费" },
];

const radioGroupCode = `<RadioGroup
  label="套餐"
  value={plan}
  onValueChange={setPlan}
  options={options}
/>`;

function RadioGroupDemo() {
  const [plan, setPlan] = React.useState("team");

  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <RadioGroup
        label="套餐"
        value={plan}
        onValueChange={setPlan}
        options={radioGroupOptions}
      />
    </div>
  );
}

const radioCardsOptions = [
  {
    value: "standard",
    label: "标准配送",
    description: "3 到 5 个工作日",
    meta: "免费",
  },
  {
    value: "express",
    label: "加急配送",
    description: "1 到 2 个工作日",
    meta: "¥ 12",
  },
  {
    value: "sameday",
    label: "当日达",
    description: "仅限市区",
    meta: "暂不可用",
    disabled: true,
    disabledReason: "当前地址不在服务范围",
  },
];

const radioCardsCode = `<RadioCards
  aria-label="配送方式"
  value={shipping}
  onValueChange={setShipping}
  options={options}
  layout="list"
/>`;

function RadioCardsDemo() {
  const [shipping, setShipping] = React.useState("express");

  return (
    <div style={{ width: "100%", maxWidth: 460 }}>
      <RadioCards
        aria-label="配送方式"
        value={shipping}
        onValueChange={setShipping}
        options={radioCardsOptions}
        layout="list"
      />
    </div>
  );
}

const segmentOptions = [
  { value: "list", label: "列表", accessory: "12" },
  { value: "grid", label: "网格" },
  { value: "timeline", label: "时间线" },
];

const segmentedControlCode = `<SegmentedControl
  label="视图"
  value={view}
  onValueChange={setView}
  options={options}
/>`;

function SegmentedControlDemo() {
  const [view, setView] = React.useState("list");

  return (
    <SegmentedControl
      label="视图"
      value={view}
      onValueChange={setView}
      options={segmentOptions}
    />
  );
}

const segmentedControlFullCode = `<SegmentedControl
  label="周期"
  value={range}
  onValueChange={setRange}
  options={ranges}
  fullWidth
/>`;

const rangeOptions = [
  { value: "day", label: "今天" },
  { value: "week", label: "本周" },
  { value: "month", label: "本月" },
];

function SegmentedControlFullDemo() {
  const [range, setRange] = React.useState("week");

  return (
    <div style={{ width: "100%", maxWidth: 320 }}>
      <SegmentedControl
        label="周期"
        value={range}
        onValueChange={setRange}
        options={rangeOptions}
        fullWidth
      />
    </div>
  );
}

const ratingCode = `<Rating
  label="满意度"
  value={score}
  onChange={setScore}
  allowHalf
  showValue
  valueLabels={["很差", "一般", "不错", "很好", "极好"]}
/>`;

function RatingDemo() {
  const [score, setScore] = React.useState(4);

  return (
    <Rating
      label="满意度"
      value={score}
      onChange={setScore}
      allowHalf
      showValue
      valueLabels={["很差", "一般", "不错", "很好", "极好"]}
    />
  );
}

const toggleGroupCode = `<ToggleGroup type="single" label="文本样式" defaultValue="bold">
  <ToggleGroupItem value="bold" label="加粗">
    <Bold size={16} strokeWidth={1.75} />
  </ToggleGroupItem>
  <ToggleGroupItem value="italic" label="斜体">
    <Italic size={16} strokeWidth={1.75} />
  </ToggleGroupItem>
  <ToggleGroupItem value="underline" label="下划线">
    <Underline size={16} strokeWidth={1.75} />
  </ToggleGroupItem>
</ToggleGroup>`;

function ToggleGroupDemo() {
  return (
    <ToggleGroup type="single" label="文本样式" defaultValue="bold">
      <ToggleGroupItem value="bold" label="加粗">
        <Bold size={16} strokeWidth={1.75} />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" label="斜体">
        <Italic size={16} strokeWidth={1.75} />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" label="下划线">
        <Underline size={16} strokeWidth={1.75} />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

const toggleGroupMultipleCode = `<ToggleGroup type="multiple" label="对齐" defaultValue={["left"]}>
  <ToggleGroupItem value="left" label="左对齐">
    <AlignLeft size={16} strokeWidth={1.75} />
  </ToggleGroupItem>
  <ToggleGroupItem value="center" label="居中">
    <AlignCenter size={16} strokeWidth={1.75} />
  </ToggleGroupItem>
  <ToggleGroupItem value="right" label="右对齐">
    <AlignRight size={16} strokeWidth={1.75} />
  </ToggleGroupItem>
</ToggleGroup>`;

function ToggleGroupMultipleDemo() {
  return (
    <ToggleGroup type="multiple" label="对齐" defaultValue={["left"]}>
      <ToggleGroupItem value="left" label="左对齐">
        <AlignLeft size={16} strokeWidth={1.75} />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" label="居中">
        <AlignCenter size={16} strokeWidth={1.75} />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" label="右对齐">
        <AlignRight size={16} strokeWidth={1.75} />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

const billingToggleCode = `<BillingToggle value={period} onValueChange={setPeriod} options={periods} />
<BillingPrice
  amount={period === "yearly" ? 39 : 49}
  was={period === "yearly" ? 49 : undefined}
  period={period === "yearly" ? "每月，按年付费" : "每月"}
/>`;

const billingPeriods = [
  { value: "monthly", label: "按月" },
  { value: "yearly", label: "按年", badge: "省 20%", activeBadge: "每年省 ¥120" },
];

function BillingToggleDemo() {
  const [period, setPeriod] = React.useState("yearly");

  return (
    <div className="s-stack-tight">
      <BillingToggle
        value={period}
        onValueChange={setPeriod}
        options={billingPeriods}
      />
      <BillingPrice
        amount={period === "yearly" ? 39 : 49}
        was={period === "yearly" ? 49 : undefined}
        period={period === "yearly" ? "每月，按年付费" : "每月"}
      />
    </div>
  );
}

const sliderCode = `<Slider
  label="缩放"
  min={50}
  max={200}
  defaultValue={120}
  format={value => \`\${value}%\`}
/>`;

const sliderRangeCode = `<Slider
  label="价格区间"
  min={0}
  max={1000}
  step={50}
  value={range}
  onValueChange={setRange}
  marks={[
    { value: 0, label: "¥0" },
    { value: 500, label: "¥500" },
    { value: 1000, label: "¥1k" },
  ]}
  format={value => \`¥\${value}\`}
/>`;

const sliderDisabledCode = `<Slider label="已锁定" defaultValue={40} disabled />`;

const elasticSliderCode = `<ElasticSlider
  label="亮度"
  defaultValue={65}
  format={value => \`\${value}%\`}
/>`;

const elasticSliderMarksCode = `<ElasticSlider
  label="强度"
  defaultValue={40}
  marks={[
    { value: 0, label: "关闭" },
    { value: 50, label: "中" },
    { value: 100, label: "满" },
  ]}
/>`;

const rangeHistogramSliderCode = `<RangeHistogramSlider
  label="价格"
  data={prices}
  min={0}
  max={900}
  step={10}
  defaultValue={[300, 700]}
  format={value => \`¥\${value}\`}
/>`;

const rulerSliderCode = `<RulerSlider
  label="身高"
  min={120}
  max={220}
  defaultValue={172}
  unit="cm"
/>`;

const rulerSliderDurationCode = `<RulerSlider
  label="专注时长"
  min={0}
  max={60}
  majorEvery={5}
  spacing={14}
  defaultValue={25}
  unit="分钟"
/>`;

const windowRangeCode = `<WindowRange
  label="访问量"
  data={visits}
  value={range}
  onValueChange={setRange}
  minSpan={6}
  format={dayLabel}
  formatSpan={span => \`\${span + 1} 天\`}
  ticks={ticks}
  live
/>`;

const lensRangeCode = `<LensRange
  label="薪资区间"
  min={40_000}
  max={160_000}
  step={1_000}
  value={band}
  onValueChange={setBand}
  presets={salaryPresets}
  format={value => \`¥\${Math.round(value / 1_000)}k\`}
  thumbLabels={["最低薪资", "最高薪资"]}
/>`;

const prices = Array.from({ length: 160 }, (_, index) =>
  80 + Math.round(Math.abs(Math.sin(index / 3.1)) * 620 + (index % 7) * 24),
);
const visits = Array.from({ length: 90 }, (_, index) =>
  Math.round(1240 + Math.sin(index / 4) * 420 + Math.cos(index / 9) * 260 + index * 6),
);
const ticks = [
  { value: 0, label: "8 月 1 日" },
  { value: 30, label: "9 月 1 日" },
  { value: 60, label: "10 月 1 日" },
  { value: 89, label: "10 月 30 日" },
];
const salaryPresets = [
  { value: 62_000, label: "入门" },
  { value: 82_000, label: "中位" },
  { value: 104_000, label: "上游" },
];
// 一组固定的报价样本，用来让注释里的两个百分比随区间实时变化。
const salaryOffers = Array.from({ length: 240 }, (_, index) => {
  const wave = Math.sin(index / 6) * 0.2 + Math.cos(index / 2.7) * 0.08;
  return Math.round(82_000 * Math.exp(wave + ((index % 13) - 6) * 0.03));
});
const dayLabel = (index: number) => `${8 + Math.floor(index / 30)} 月 ${(index % 30) + 1} 日`;

const windowSpans = [
  { id: "7d", label: "7 天", value: [83, 89] as [number, number] },
  { id: "30d", label: "30 天", value: [60, 89] as [number, number] },
  { id: "90d", label: "90 天", value: [0, 89] as [number, number] },
];

// 指标跟随所选窗口：总量取窗口内访问量之和，百分比对比紧邻的前一个等长窗口。
function windowMetrics([start, end]: [number, number]) {
  const from = Math.max(0, Math.round(start));
  const to = Math.min(visits.length - 1, Math.round(end));
  const days = Math.max(1, to - from + 1);
  const total = visits.slice(from, to + 1).reduce((sum, value) => sum + value, 0);
  const previousTo = from - 1;
  const previousFrom = previousTo - days + 1;
  const previous = previousFrom >= 0
    ? visits.slice(previousFrom, previousTo + 1).reduce((sum, value) => sum + value, 0)
    : null;
  const change = previous && previous > 0 ? ((total - previous) / previous) * 100 : null;
  return { total, days, change };
}

function WindowRangeDemo() {
  const [span, setSpan] = React.useState("30d");
  const [range, setRange] = React.useState<[number, number]>([60, 89]);
  const { total, days, change } = windowMetrics(range);

  function choose(item: { id: string; value: [number, number] }) {
    setSpan(item.id);
    setRange(item.value);
  }

  return (
    <div className="s-demo">
      <div className="s-demo-card">
        <div className="s-demo-head">
          <div className="s-demo-metric">
            <span className="s-demo-label">访问量</span>
            <span className="s-demo-total">{total.toLocaleString("en-US")}</span>
            <span className="s-demo-change" data-trend={change === null ? undefined : change >= 0 ? "up" : "down"}>
              <b>{change === null ? "—" : `${change >= 0 ? "+" : ""}${change.toFixed(1)}%`}</b>
              {change === null ? "无可比区间" : `相比前 ${days} 天`}
            </span>
          </div>
          <div className="s-demo-seg">
            {windowSpans.map((item) => (
              <button key={item.id} type="button" aria-pressed={span === item.id} onClick={() => choose(item)}>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        <WindowRange
          label="访问量"
          data={visits}
          value={range}
          onValueChange={setRange}
          minSpan={6}
          format={dayLabel}
          formatSpan={(value) => `${value + 1} 天`}
          ticks={ticks}
          live
        />
      </div>
    </div>
  );
}

function SliderRangeDemo() {
  const [range, setRange] = React.useState<[number, number]>([200, 800]);

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <Slider
        label="价格区间"
        min={0}
        max={1000}
        step={50}
        value={range}
        onValueChange={setRange}
        marks={[
          { value: 0, label: "¥0" },
          { value: 500, label: "¥500" },
          { value: 1000, label: "¥1k" },
        ]}
        format={(value) => `¥${value}`}
      />
    </div>
  );
}

function LensRangeDemo() {
  const [band, setBand] = React.useState<[number, number]>([74_000, 96_000]);
  const [monthly, setMonthly] = React.useState(false);
  const above = Math.round((salaryOffers.filter((value) => value <= band[1]).length / salaryOffers.length) * 100);
  const covered = Math.round((salaryOffers.filter((value) => value >= band[0] && value <= band[1]).length / salaryOffers.length) * 100);

  // 切换年月只改读数的写法，定义域与预设不变，节点和滑钮因此不会移动。
  return (
    <div className="s-demo s-demo-narrow">
      <div className="s-demo-card">
        <div className="s-demo-head">
          <div className="s-demo-role">
            <h3 className="s-demo-title">高级产品设计师</h3>
            <span className="s-demo-meta">柏林，全职</span>
          </div>
          <div className="s-demo-seg">
            <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}><span>按年</span></button>
            <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}><span>按月</span></button>
          </div>
        </div>
        <LensRange
          label="薪资区间"
          min={40_000}
          max={160_000}
          step={1_000}
          value={band}
          onValueChange={setBand}
          presets={salaryPresets}
          format={(amount) => monthly
            ? `¥${Math.round(amount / 12).toLocaleString("en-US")}`
            : `¥${Math.round(amount / 1_000)}k`}
          thumbLabels={["最低薪资", "最高薪资"]}
        />
        <p className="s-demo-note">
          该区间的上限高于这一职位 <span className="s-demo-figure">{above}%</span> 的报价，并覆盖市场 <span className="s-demo-figure">{covered}%</span> 的区间。
        </p>
      </div>
    </div>
  );
}

const pickerCalendarCode = `<Calendar value={date} onChange={setDate} showToday />`;

const pickerDateCode = `<DatePicker
  label="到期日"
  description="点击展开月历"
  value={date}
  onChange={setDate}
  showToday
/>`;

const pickerRangeCode = `<DateRangePicker
  label="报表区间"
  value={range}
  onChange={setRange}
  presets={presets}
/>`;

const pickerTimeCode = `<TimePicker label="提醒时间" value={time} onChange={setTime} minuteStep={15} />
<TimePicker label="值班开始" value={evening} onChange={setEvening} minuteStep={30} format="24h" />`;

const pickerColorCode = `<ColorPicker
  label="强调色"
  value={color}
  onValueChange={setColor}
  swatches={swatches}
  onSwatchesChange={setSwatches}
  maxSwatches={5}
/>`;

const pickerEmojiCode = `<div className="s-emoji-demo">
  <div className="s-emoji-thread">
    <ol className="s-emoji-chat" aria-label="产品频道">{messages}</ol>
    <form className="s-emoji-composer" onSubmit={event => { event.preventDefault(); send(); }}>
      <textarea rows={2} placeholder="输入消息" value={message} onChange={event => setMessage(event.target.value)} aria-label="消息" />
      <div className="s-emoji-toolbar">
        <Popover.Root open={open} onOpenChange={setOpen}>
          <Popover.Trigger asChild>
            <button type="button" aria-label="添加表情"><SmilePlus size={16} /></button>
          </Popover.Trigger>
          <Popover.Content side="top" align="end" sideOffset={8} className="s-emoji-pop">
            <EmojiPicker onSelect={insert} />
          </Popover.Content>
        </Popover.Root>
        <span className="s-emoji-hint">按住 Shift 可连续选择</span>
        <button type="submit" aria-label="发送消息" disabled={!message.trim()}><SendHorizontal size={16} /></button>
      </div>
    </form>
  </div>
</div>`;

const shiftDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

const reportPresets = [
  { label: "今天", range: (today: Date) => ({ start: today, end: today }) },
  {
    label: "最近 7 天",
    range: (today: Date) => ({ start: shiftDays(today, -6), end: today }),
  },
  {
    label: "最近 30 天",
    range: (today: Date) => ({ start: shiftDays(today, -29), end: today }),
  },
  {
    label: "本月",
    range: (today: Date) => ({
      start: new Date(today.getFullYear(), today.getMonth(), 1),
      end: today,
    }),
  },
  {
    label: "年初至今",
    range: (today: Date) => ({
      start: new Date(today.getFullYear(), 0, 1),
      end: today,
    }),
  },
];

const accentSwatches = [
  { id: "ink", color: "#1B1B1F" },
  { id: "blue", color: "#2F6BFF" },
  { id: "mint", color: "#12B886" },
  { id: "amber", color: "#F59F00" },
];

const emojiMessages = [
  {
    id: 1,
    author: "Jordan Reyes",
    text: "发布清单都绿了。下午 3 点上线定价页，除非有人反对。",
  },
  {
    id: 2,
    author: "Chloe Nguyen",
    text: "文案定稿，截图也换好了。",
  },
];

function PickerCalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(undefined);

  // 挂载后再写入当月日期，避免服务端渲染与客户端日期不一致。
  React.useEffect(() => {
    const now = new Date();
    setDate(new Date(now.getFullYear(), now.getMonth(), 11));
  }, []);

  return (
    <div className="s-calendar-demo">
      <div className="s-calendar-frame">
        <div className="s-calendar-card">
          <Calendar value={date} onChange={setDate} showToday />
        </div>
      </div>
    </div>
  );
}

function PickerDateDemo() {
  const [date, setDate] = React.useState<Date | undefined>(undefined);

  return (
    <div style={{ width: 360 }}>
      <DatePicker
        label="到期日"
        description="点击展开月历"
        value={date}
        onChange={setDate}
        showToday
      />
    </div>
  );
}

function PickerRangeDemo() {
  const [range, setRange] = React.useState<DateRange | null>(null);

  return (
    <div style={{ width: "100%", maxWidth: 720 }}>
      <DateRangePicker
        label="报表区间"
        value={range}
        onChange={setRange}
        presets={reportPresets}
      />
    </div>
  );
}

function PickerTimeDemo() {
  const [time, setTime] = React.useState("09:30");
  const [evening, setEvening] = React.useState("18:00");

  return (
    <div style={{ display: "grid", width: 360, gap: 16 }}>
      <TimePicker
        label="提醒时间"
        value={time}
        onChange={setTime}
        minuteStep={15}
      />
      <TimePicker
        label="值班开始"
        value={evening}
        onChange={setEvening}
        minuteStep={30}
        format="24h"
      />
    </div>
  );
}

function PickerColorDemo() {
  const [color, setColor] = React.useState("#2F6BFF");
  const [swatches, setSwatches] = React.useState(accentSwatches);

  return (
    <div style={{ width: 360 }}>
      <ColorPicker
        label="强调色"
        value={color}
        onValueChange={setColor}
        swatches={swatches}
        onSwatchesChange={setSwatches}
        maxSwatches={5}
      />
    </div>
  );
}

function PickerEmojiDemo() {
  const [open, setOpen] = React.useState(false);
  const [message, setMessage] = React.useState("文案定稿，截图也换好了，可以上线。");
  const [messages, setMessages] = React.useState(emojiMessages);
  const fieldRef = React.useRef<HTMLTextAreaElement>(null);
  const listRef = React.useRef<HTMLOListElement>(null);
  const nextId = React.useRef(emojiMessages.length + 1);

  function insertEmoji(
    selection: EmojiSelection,
    event: MouseEvent | KeyboardEvent,
  ) {
    const field = fieldRef.current;
    const start = field?.selectionStart ?? message.length;
    const end = field?.selectionEnd ?? start;
    setMessage((previous) => previous.slice(0, start) + selection.emoji + previous.slice(end));
    requestAnimationFrame(() => {
      field?.focus();
      field?.setSelectionRange(start + selection.emoji.length, start + selection.emoji.length);
    });
    if (!event.shiftKey) setOpen(false);
  }

  function sendMessage() {
    const text = message.trim();
    if (!text) return;
    const id = nextId.current;
    nextId.current += 1;
    setMessages((previous) => [...previous, { id, author: "你", text }]);
    setMessage("");
    fieldRef.current?.focus();
  }

  // 新消息落在末尾，滚动跟随；尊重系统的减少动态效果设置。
  React.useEffect(() => {
    const list = listRef.current;
    if (!list || messages.length === 0) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ top: list.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [messages.length]);

  return (
    <div className="s-emoji-demo">
      <div className="s-emoji-thread">
        <ol ref={listRef} className="s-emoji-chat" aria-label="产品频道">
          {messages.map((item) => (
            <li key={item.id} className="s-emoji-msg">
              <span className="s-emoji-avatar" aria-hidden="true">
                {item.author.slice(0, 1)}
              </span>
              <div className="s-emoji-body">
                <span className="s-emoji-author">{item.author}</span>
                <p className="s-emoji-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <form
          className="s-emoji-composer"
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
        >
          <label className="s-emoji-sr" htmlFor="emoji-demo-message">
            消息
          </label>
          <textarea
            id="emoji-demo-message"
            ref={fieldRef}
            className="s-emoji-input"
            rows={2}
            placeholder="输入消息"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <div className="s-emoji-toolbar">
            <Popover.Root open={open} onOpenChange={setOpen}>
              <Popover.Trigger asChild>
                <button
                  type="button"
                  className="s-emoji-trigger"
                  data-open={open ? "" : undefined}
                  aria-label="添加表情"
                >
                  <SmilePlus size={16} aria-hidden="true" />
                </button>
              </Popover.Trigger>
              <Popover.Content
                className="s-emoji-pop"
                side="top"
                align="end"
                sideOffset={8}
                collisionPadding={12}
                aria-label="表情选择"
              >
                <EmojiPicker onSelect={insertEmoji} />
              </Popover.Content>
            </Popover.Root>
            <span className="s-emoji-hint">按住 Shift 可连续选择</span>
            <button
              type="submit"
              className="s-emoji-send"
              aria-label="发送消息"
              disabled={message.trim() === ""}
            >
              <SendHorizontal size={16} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const richTextDemoCode = `<div className="s-editor-demo">
  <RichTextEditor
    ref={editor}
    defaultValue={sample}
    onChange={setValue}
    onHistoryChange={setHistory}
  />
  <pre>{format === "markdown" ? value.markdown : value.html}</pre>
</div>`;

const signatureContractCode = `<SignaturePad
  signer="林知远"
  fileName="lin-signature"
  label="签署姓名"
  onChange={setStrokes}
/>`;
const dropAttachmentCode = `<FileDropzone
  accept=".pdf,image/*"
  maxFiles={3}
  maxSize={10 * 1024 * 1024}
  label="添加附件"
  defaultItems={items}
  onUpload={simulateFileUpload}
/>`;

const avatarProfileCode = `<AvatarUpload
  name="林知远"
  onUpload={async (image, { report }) => {
    await simulateProgress(report);
  }}
/>`;

const simulateProgress = (report: (value: number) => void, duration = 1200) =>
  new Promise<void>((resolve) => {
    const start = performance.now();
    const step = (now: number) => {
      const value = Math.min(1, (now - start) / duration);
      report(value);
      if (value < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });

function simulateFileUpload(
  item: FileDropzoneItem,
  { onProgress, signal }: FileDropzoneUploadOptions,
) {
  return new Promise<void>((resolve, reject) => {
    let percent = 0;
    const timer = setInterval(() => {
      percent = Math.min(100, percent + 12);
      onProgress(percent);
      if (percent < 100) return;
      clearInterval(timer);
      if (item.name.toLowerCase().includes("draft")) {
        reject(new Error("草稿文件未通过校验"));
      } else {
        resolve();
      }
    }, 180);
    signal.addEventListener("abort", () => {
      clearInterval(timer);
      reject(new Error("已取消"));
    });
  });
}

const richTextSample =
  "<h2>冬季发布说明</h2><p>这一版把设置页拆成三个面板，并把快捷键收进 <strong>命令面板</strong>。</p><ul><li>新增批量导出</li><li>深色模式跟随系统</li></ul><blockquote><p>升级后旧链接会自动跳转。</p></blockquote>";

/** The editor emits one flat HTML line; the preview breaks it at block boundaries and indents the nesting. */
function formatHtml(html: string): string {
  const block = "p|h1|h2|h3|ul|ol|li|blockquote|pre|hr";
  const spaced = html
    .replace(new RegExp(`<(${block})(\\s[^>]*)?>`, "gi"), "\n<$1$2>")
    .replace(new RegExp(`</(${block})>`, "gi"), "</$1>\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
  let depth = 0;
  return spaced
    .split("\n")
    .map((line) => {
      const text = line.trim();
      if (!text) return "";
      if (/^<\//.test(text)) depth = Math.max(0, depth - 1);
      const out = `${"  ".repeat(depth)}${text}`;
      const name = /^<([a-z0-9]+)/i.exec(text)?.[1]?.toLowerCase();
      const closesItself = /\/>$/.test(text) || (name ? new RegExp(`</${name}>$`, "i").test(text) : false);
      if (name && !/^<\//.test(text) && !closesItself && !["hr", "br", "img"].includes(name)) depth += 1;
      return out;
    })
    .filter(Boolean)
    .join("\n");
}

function RichTextDemo() {
  const editor = React.useRef<RichTextEditorHandle>(null);
  const [value, setValue] = React.useState<RichTextValue>({
    html: "",
    markdown: "",
    text: "",
    empty: true,
  });
  const [history, setHistory] = React.useState({ canUndo: false, canRedo: false });
  const [format, setFormat] = React.useState<"markdown" | "html">("markdown");
  const [copied, setCopied] = React.useState(false);
  const copyTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const node = editor.current;
    if (node) {
      setValue({
        html: node.getHTML(),
        markdown: node.getMarkdown(),
        text: node.getText(),
        empty: !node.getText(),
      });
    }
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  function copy() {
    const clipboard = navigator.clipboard;
    if (!clipboard) return;
    const text = format === "markdown" ? value.markdown : formatHtml(value.html);
    void clipboard.writeText(text).then(() => {
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1600);
    }, () => undefined);
  }

  function reset() {
    editor.current?.setHTML(richTextSample);
    setFormat("markdown");
  }

  return (
    <div className="s-editor-demo">
      <div className="s-editor-demo-card">
        <div className="s-editor-demo-head">
          <div className="s-editor-demo-actions">
            <button type="button" disabled={!history.canUndo} onClick={() => editor.current?.undo()}>
              撤销
            </button>
            <button type="button" disabled={!history.canRedo} onClick={() => editor.current?.redo()}>
              重做
            </button>
            <button type="button" onClick={reset}>重置示例</button>
          </div>
          <span className="s-editor-demo-count">{value.text.replace(/\s/g, "").length} 字符</span>
        </div>
        <div className="s-editor-demo-body">
          <div className="s-editor-demo-writer">
            <RichTextEditor
              ref={editor}
              defaultValue={richTextSample}
              aria-label="发布说明"
              onChange={setValue}
              onHistoryChange={setHistory}
            />
          </div>
          <div className="s-editor-demo-output">
            <div className="s-editor-demo-outputBar">
              <div className="s-editor-demo-seg">
                <button type="button" aria-pressed={format === "markdown"} onClick={() => setFormat("markdown")}>
                  Markdown
                </button>
                <button type="button" aria-pressed={format === "html"} onClick={() => setFormat("html")}>
                  HTML
                </button>
              </div>
              <button type="button" className="s-editor-demo-copy" onClick={copy}>
                {copied ? "已复制" : "复制"}
              </button>
            </div>
            <pre className="s-editor-demo-source" aria-live="polite">
              {format === "markdown" ? value.markdown : formatHtml(value.html)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

function SignatureContractDemo() {
  const [, setStrokes] = React.useState<InkStroke[]>([]);
  return (
    <div className="s-sign-demo">
      <SignaturePad
        signer="林知远"
        fileName="lin-signature"
        label="签署姓名"
        onChange={setStrokes}
      />
    </div>
  );
}

function DropAttachmentDemo() {
  return (
    <div className="s-drop-demo">
      <FileDropzone
        accept=".pdf,image/*"
        maxFiles={3}
        maxSize={10 * 1024 * 1024}
        label="添加附件"
        description="拖入合同或截图，也可以从设备中选择"
        defaultItems={uploadHistoryItems}
        onUpload={simulateFileUpload}
      />
    </div>
  );
}

const uploadHistoryItems: FileDropzoneItem[] = [
  { id: "q3", name: "q3-report.pdf", size: 842_000, status: "uploaded", progress: 100 },
  {
    id: "brand",
    name: "brand-kit.zip",
    size: 5_400_000,
    status: "failed",
    error: "网络中断，请重试",
    retryable: true,
  },
];

function AvatarProfileDemo() {
  return (
    <div className="s-avatar-demo">
      <div className="s-avatar-demo-head">
        <h3 className="s-avatar-demo-title">个人资料</h3>
        <p className="s-avatar-demo-lede">点击头像选择照片，拖动与滚轮调整裁剪。上传为模拟过程。</p>
      </div>
      <AvatarUpload
        name="林知远"
        onUpload={async (_image, { report }) => {
          await simulateProgress(report);
        }}
        onRemove={() => undefined}
      />
    </div>
  );
}

const tabsCode = `<Tabs defaultValue="overview">
  <TabsList aria-label="工作区视图">
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="activity">动态</TabsTrigger>
    <TabsTrigger value="settings">设置</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">这个工作区的概况与当前健康状态。</TabsContent>
  <TabsContent value="activity">最近 24 小时的部署、告警与权限变更。</TabsContent>
  <TabsContent value="settings">成员、通知与计费的默认值。</TabsContent>
</Tabs>`;

const breadcrumbCode = `<Breadcrumb
  items={trail.map((label, index) => ({
    label,
    onClick: index < trail.length - 1
      ? () => setTrail(trail.slice(0, index + 1))
      : undefined,
  }))}
/>`;

const paginationCode = `<p>
  显示项目 <span>{range}</span>
</p>
<Pagination page={page} pageCount={5} onPageChange={setPage} label="项目分页" />`;

const megaMenuCode = `<MegaMenuMorph
  items={items}
  brand={{ name: "Northwind", mark: <SiteMark /> }}
  actions={[
    { label: "登录", href: "#sign-in", variant: "quiet" },
    { label: "开始使用", href: "#start", variant: "primary" },
  ]}
  current={current}
  onNavigate={destination => {
    if (destination.section) setCurrent(destination.section);
    setVisit(\`前往 \${destination.label}\`);
  }}
/>`;

const tocProgressCode = `<TocProgress
  items={items}
  scrollContainer={articleRef}
  offset={24}
  readingTime={7}
  title="本页内容"
  formatTimeLeft={minutes => \`还剩 \${minutes} 分钟\`}
  doneLabel="读完了"
/>`;

function TabsDemo() {
  return (
    <div className="s-nav-tabs-preview">
      <Tabs defaultValue="overview">
        <TabsList aria-label="工作区视图">
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="activity">动态</TabsTrigger>
          <TabsTrigger value="settings">设置</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="s-nav-caption">这个工作区的概况与当前健康状态。</p>
        </TabsContent>
        <TabsContent value="activity">
          <p className="s-nav-caption">最近 24 小时的部署、告警与权限变更。</p>
        </TabsContent>
        <TabsContent value="settings">
          <p className="s-nav-caption">成员、通知与计费的默认值。</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const breadcrumbTree: Record<string, string[]> = {
  项目: ["Arc 发布", "增长实验", "计费改版"],
  "Arc 发布": ["设计评审", "发布说明"],
  设计评审: ["动效调整", "终稿文案"],
};

function BreadcrumbDemo() {
  const [trail, setTrail] = React.useState(["项目", "Arc 发布", "设计评审"]);
  const current = trail[trail.length - 1];
  const pages = breadcrumbTree[current] ?? [];
  return (
    <div className="s-nav-breadcrumb">
      <div className="s-nav-bc-frame">
        <div className="s-nav-bc-frame-inner">
          <Breadcrumb
            items={trail.map((label, index) => ({
              label,
              onClick: index < trail.length - 1 ? () => setTrail(trail.slice(0, index + 1)) : undefined,
            }))}
          />
        </div>
      </div>
      <div className="s-nav-bc-pages">
        {pages.length > 0 ? (
          <ul className="s-nav-bc-list" aria-label={`${current}中的页面`}>
            {pages.map((page) => (
              <li key={page}>
                <button type="button" className="s-nav-bc-row" onClick={() => setTrail([...trail, page])}>
                  <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{page}</span>
                  <ChevronRight size={16} strokeWidth={1.75} className="s-nav-bc-chevron" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="s-nav-bc-empty">{current}中没有页面</p>
        )}
      </div>
    </div>
  );
}

function PaginationDemo() {
  const [page, setPage] = React.useState(2);
  const pageSize = 10;
  const range = `${(page - 1) * pageSize + 1}–${page * pageSize}`;
  return (
    <div className="s-nav-pager-preview">
      <div className="s-nav-pager-stack">
        <p className="s-nav-pager-muted">
          显示项目{" "}
          <span className="s-nav-pager-range">
            <span className="s-nav-pager-sizer" aria-hidden="true">
              00–00
            </span>
            <motion.span
              key={range}
              initial={{ opacity: 0, filter: "blur(2px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.15 }}
            >
              {range}
            </motion.span>
          </span>
        </p>
        <Pagination page={page} pageCount={5} onPageChange={setPage} label="项目分页" />
      </div>
    </div>
  );
}

function SiteMark() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <rect x="2" y="2" width="16" height="16" rx="5" fill="currentColor" />
      <path d="M6.5 7.5h7M10 7.5v6" stroke="var(--background)" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

const megaMenuItems: MegaMenuItem[] = [
  {
    value: "product",
    label: "产品",
    groups: [
      {
        title: "收款",
        links: [
          { label: "结账", description: "46 种货币的托管页面", icon: <CreditCard size={17} />, href: "#checkout" },
          { label: "订阅", description: "周期计费、用量与发票", icon: <Repeat size={17} />, href: "#billing" },
        ],
      },
      {
        title: "运营",
        links: [{ label: "对账", description: "每日结算与流水", href: "#reports" }],
      },
    ],
    feature: {
      title: "欧盟即时结款",
      description: "卖家现在几秒内到账。",
      cta: "查看公告",
      href: "#payouts",
    },
  },
  {
    value: "solutions",
    label: "方案",
    groups: [
      {
        title: "按行业",
        links: [
          { label: "电商", description: "多店铺收款与分账", href: "#retail" },
          { label: "SaaS", description: "席位与用量混合计费", href: "#saas" },
        ],
      },
    ],
  },
  {
    value: "developers",
    label: "开发者",
    groups: [
      {
        title: "文档",
        links: [
          { label: "快速开始", icon: <Zap size={17} />, href: "#quickstart" },
          { label: "API 参考", icon: <BookOpen size={17} />, href: "#api" },
        ],
      },
    ],
    footer: (
      <span className="s-mm-status">
        <i aria-hidden="true" />
        所有系统运行正常
        <span className="s-mm-status-meta">更新于 2 分钟前</span>
      </span>
    ),
  },
  { value: "pricing", label: "定价", href: "#pricing" },
];

function MegaMenuDemo() {
  const [current, setCurrent] = React.useState("product");
  const [visit, setVisit] = React.useState("选择页头中的任意目的地");
  const [safeArea, setSafeArea] = React.useState(false);
  return (
    <div className="s-mm-demo">
      <div className="s-mm-window">
        <MegaMenuMorph
          items={megaMenuItems}
          brand={{ name: "Northwind", mark: <SiteMark /> }}
          actions={[
            { label: "登录", href: "#sign-in", variant: "quiet" },
            { label: "开始使用", href: "#start", variant: "primary" },
          ]}
          current={current}
          showSafeArea={safeArea}
          onNavigate={(destination) => {
            if (destination.section) setCurrent(destination.section);
            setVisit(`前往 ${destination.label}`);
          }}
        />
        <div className="s-mm-page">
          <h3 className="s-mm-title">用 46 种货币收款，按你的货币结算</h3>
          <p className="s-mm-lead">结账、订阅与分账共用一套集成，风控评分与对账开箱可用。</p>
          <p className="s-mm-visit" aria-live="polite">
            <motion.span
              key={visit}
              className="s-mm-visit-text"
              initial={{ opacity: 0, filter: "blur(2px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.15 }}
            >
              {visit}
            </motion.span>
          </p>
        </div>
      </div>
      <div className="s-mm-controls">
        <Switch checked={safeArea} onCheckedChange={setSafeArea} label="显示安全三角" />
        <span className="s-mm-hint">斜着从菜单移向链接，或用 Tab 进入后以方向键操作</span>
      </div>
    </div>
  );
}

const tocItems: TocProgressItem[] = [
  { id: "toc-why", label: "为什么关注冷启动" },
  { id: "toc-measure", label: "测量启动过程" },
  { id: "toc-trace", label: "追踪每个阶段", level: 2 },
  { id: "toc-phases", label: "时间花在哪里", level: 2 },
  { id: "toc-resolve", label: "模块解析", level: 3 },
  { id: "toc-lazy", label: "按需加载" },
  { id: "toc-split", label: "拆分产物", level: 2 },
  { id: "toc-result", label: "结果" },
];

const tocSections: { id: string; level: 1 | 2 | 3; title: string; body: string[]; code?: string }[] = [
  {
    id: "toc-why",
    level: 1,
    title: "为什么关注冷启动",
    body: [
      "每次结账都会在支付面板出现前运行一次定价函数。热实例上它 38 毫秒就返回，冷实例在第 95 百分位要 1.9 秒，而三月里有九分之一的请求落在冷实例上。",
      "慢请求并不是均匀分布的。它们集中在一次发布后的第一次结账，以及夜间休眠的区域，恰好是商家最可能在看着的时候。",
    ],
  },
  {
    id: "toc-measure",
    level: 1,
    title: "测量启动过程",
    body: [
      "看不见就修不好，所以第一周全部用来加追踪。每个实例现在上报四个时间点：进程启动、运行时就绪、首个 import 解析完成、首个响应写出。",
      "我们对每一个冷请求采样，三天就拿到了四万次启动，足够按区域、发布与内存规格拆分。",
    ],
  },
  {
    id: "toc-trace",
    level: 2,
    title: "追踪每个阶段",
    body: ["时间点写进已有的请求日志，而不是新开管道。这样改动只有四十行，还能在同一条查询里对比冷热请求。"],
  },
  {
    id: "toc-phases",
    level: 2,
    title: "时间花在哪里",
    body: [
      "运行时启动只占 180 毫秒。其余几乎都在我们自己的代码运行之前：解析并求值 1400 个模块，大多是被两个只调用一次就再没用过的 SDK 拖进来的。",
      "内存规格几乎不重要。翻倍只换来 90 毫秒，说明启动在等文件系统而不是处理器。",
    ],
  },
  {
    id: "toc-resolve",
    level: 3,
    title: "模块解析",
    body: ["仅解析就花了 610 毫秒，因为每次 import 都要向上翻六层目录找包清单。把函数打成单文件后这段路彻底消失。"],
    code: `boot.mark("runtime-ready");
const pricing = await import("./pricing");
boot.mark("first-import");`,
  },
  {
    id: "toc-lazy",
    level: 1,
    title: "按需加载",
    body: ["打包解决了查找，但求值仍然慢。答案是不要在请求可能用不到的地方做求值。"],
  },
  {
    id: "toc-split",
    level: 2,
    title: "拆分产物",
    body: ["入口从 2.3 MB 降到 190 KB，税务、汇率与风控拆成三个分块，五次结账里只有一次会用到。"],
  },
  {
    id: "toc-result",
    level: 1,
    title: "结果",
    body: [
      "冷启动在第 95 百分位从 1.9 秒降到 740 毫秒，减少 61%，冷实例承担的请求从九分之一降到四十分之一，热请求的延迟没有变化。",
      "发布后首次请求的结账放弃率在一个月里从 6.1% 降到 4.4%。",
    ],
  },
];

function TocProgressDemo() {
  const articleRef = React.useRef<HTMLElement>(null);
  return (
    <div className="s-toc-demo">
      <section className="s-toc-article" ref={articleRef} aria-label="文章">
        <article className="s-toc-content">
          <header className="s-toc-header">
            <h3 className="s-toc-title">我们把结账冷启动缩短了 61%</h3>
            <p className="s-toc-byline">平台团队 · 2026 年 9 月 18 日</p>
          </header>
          {tocSections.map((section) => (
            <section key={section.id} className="s-toc-section" data-level={section.level}>
              {section.level === 1 ? (
                <h4 id={section.id} className="s-toc-heading">
                  {section.title}
                </h4>
              ) : section.level === 2 ? (
                <h5 id={section.id} className="s-toc-heading">
                  {section.title}
                </h5>
              ) : (
                <h6 id={section.id} className="s-toc-heading">
                  {section.title}
                </h6>
              )}
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.code ? (
                <pre className="s-toc-code">
                  <code>{section.code}</code>
                </pre>
              ) : null}
            </section>
          ))}
        </article>
      </section>
      <aside className="s-toc-aside">
        <TocProgress
          items={tocItems}
          scrollContainer={articleRef}
          offset={24}
          readingTime={7}
          title="本页内容"
          formatTimeLeft={(minutes) => `还剩 ${minutes} 分钟`}
          doneLabel="读完了"
        />
      </aside>
    </div>
  );
}

/* ---------- 展开类组件 ---------- */

const faqItems = [
  {
    title: "发票可以改开公司抬头吗？",
    content:
      "可以。在「账单 · 发票」里编辑抬头与税号，之后开出的发票都会使用新的信息，历史发票不受影响。",
  },
  {
    title: "升级后原来的用量怎么算？",
    content: "升级即时生效，当前周期的剩余额度按比例折算进新套餐，不会重复扣费。",
  },
  {
    title: "可以随时降级或取消吗？",
    content: "可以。降级在当前计费周期结束时生效，期间仍可使用现有功能，数据完整保留。",
  },
  {
    title: "支持哪些付款方式？",
    content: "支持主流信用卡与对公转账；对公转账会在款项到账后一个工作日内自动开通。",
  },
];

const accordionFaqCode = `<Accordion items={faqItems} defaultOpen={0} size="lg" />`;

function AccordionFaqDemo() {
  return (
    <div className="s-expand-narrow">
      <Accordion items={faqItems} defaultOpen={0} size="lg" />
    </div>
  );
}

const expandableCardCode = `<ExpandableCard
  title="团队版"
  description="为协作团队准备的席位与权限"
  width={340}
  expandedWidth={460}
>
  <ul className="s-expand-card-list">
    <li>最多 25 个成员席位，按需增减</li>
    <li>共享模板、组件与统一品牌</li>
    <li>审计日志与成员管理后台</li>
  </ul>
</ExpandableCard>`;

function ExpandableCardDemo() {
  return (
    <div className="s-expand-center">
      <ExpandableCard
        title="团队版"
        description="为协作团队准备的席位与权限"
        width={340}
        expandedWidth={460}
      >
        <ul className="s-expand-card-list">
          <li>最多 25 个成员席位，按需增减</li>
          <li>共享模板、组件与统一品牌</li>
          <li>审计日志与成员管理后台</li>
        </ul>
      </ExpandableCard>
    </div>
  );
}

const productParagraphs = [
  "在波尔图郊外的一间小工作室手工拉坯，每只杯子都取自当地粗颗粒炻土，烧成后呈温暖的燕麦色。缎面釉在铁斑上断开，因此一套两只也不完全相同。",
  "容量 300 毫升，适合澳白、长黑或一大杯茶。杯口修得薄，杯壁足够厚以保温，未施釉的圈足经过打磨，不会划伤桌面。",
  "可用洗碗机与微波炉。由于每只都手工制作，尺寸可能相差几毫米，窑里留下的小痕迹也是器物的一部分。",
];

const reviews = [
  {
    name: "韩雨薇",
    initials: "韩",
    date: "9月18日",
    rating: 5,
    title: "实物比照片更有质感",
    body: [
      "在朋友家拿过一只之后，我买了两套，它们已经悄悄取代了橱柜里所有的杯子。斑纹釉在底部会积得深一点，于是每只在晨光下都略有不同。",
      "300 毫升的澳白装得下还有余量，比原来的瓷杯更保温，未施釉的圈足也很稳。连续两个月每天进洗碗机，没有一只出现缺口或裂纹。",
    ],
  },
  {
    name: "金大伟",
    initials: "金",
    date: "9月9日",
    rating: 4,
    title: "手感很好，杯把偏小",
    body: [
      "做工漂亮，比看上去更压手，这点我很喜欢。杯把只放得下两根手指，手大的人最后多半会扶着杯身喝水。不过它确实保温，早上的澳白放到十点还温着，我配了杯垫一起用。",
      "两只杯子一深一浅，摆在木质托盘上很耐看，朋友来家里都会拿起来问在哪里买的。",
    ],
  },
  {
    name: "苏晴",
    initials: "苏",
    date: "8月30日",
    rating: 5,
    title: "到货很快",
    body: [
      "包装扎实，两天就到了，和图片完全一致。杯壁比想象中薄，入口不烫，杯口的弧度刚好贴住嘴唇，喝起来很顺。",
      "附赠的纸卡上写了烧制日期，我照着日期把两只分开用，一只留在办公室，一只放在家里，现在每天上午都用它泡茶。",
    ],
  },
];

const expandableTextCode = `<div className="s-expand-product-demo">
  <div className="s-expand-product">
    <div className="s-expand-photo" role="img" aria-label="产品图：斑纹炻器杯">
      <Coffee size={64} strokeWidth={1.1} aria-hidden="true" />
    </div>
    <div className="s-expand-copy">
      <div className="s-expand-head">
        <h3 className="s-expand-name">斑纹炻器杯</h3>
        <p className="s-expand-price">¥268 <span>两只装</span></p>
      </div>
      <ExpandableText lines={3} moreLabel="展开全文" lessLabel="收起">
        <p>{productParagraphs[0]}</p>
        <p>{productParagraphs[1]}</p>
        <p>{productParagraphs[2]}</p>
      </ExpandableText>
    </div>
  </div>
  <section className="s-expand-reviews" aria-labelledby="s-expand-reviews-title">
    <h3 className="s-expand-reviews-title" id="s-expand-reviews-title">
      评价 <span>4.7 分 · 128 条</span>
    </h3>
    <ul className="s-expand-review-list">
      {reviews.map((review) => (
        <li key={review.name} className="s-expand-review">
          <div className="s-expand-author">
            <span className="s-expand-avatar-sm" role="img" aria-label={review.name}>
              {review.initials}
            </span>
            <span className="s-expand-reviewer">{review.name}</span>
            <span className="s-expand-date">{review.date}</span>
          </div>
          <div className="s-expand-review-head">
            <span className="s-expand-rating" role="img" aria-label={\`\${review.rating} 分，满分 5 分\`}>
              {[0, 1, 2, 3, 4].map((index) => (
                <Star
                  key={index}
                  size={13}
                  className={index < review.rating ? "s-expand-star-on" : "s-expand-star-off"}
                  aria-hidden="true"
                />
              ))}
            </span>
            <span className="s-expand-review-title">{review.title}</span>
          </div>
          <ExpandableText lines={2} moreLabel="展开全文" lessLabel="收起">
            {review.body}
          </ExpandableText>
        </li>
      ))}
    </ul>
  </section>
</div>`;

function ExpandableTextDemo() {
  return (
    <div className="s-expand-product-demo">
      <div className="s-expand-product">
        <div className="s-expand-photo" role="img" aria-label="产品图：斑纹炻器杯">
          <Coffee size={64} strokeWidth={1.1} aria-hidden="true" />
        </div>
        <div className="s-expand-copy">
          <div className="s-expand-head">
            <h3 className="s-expand-name">斑纹炻器杯</h3>
            <p className="s-expand-price">
              ¥268 <span>两只装</span>
            </p>
          </div>
          <ExpandableText lines={3} moreLabel="展开全文" lessLabel="收起">
            <p>{productParagraphs[0]}</p>
            <p>{productParagraphs[1]}</p>
            <p>{productParagraphs[2]}</p>
          </ExpandableText>
        </div>
      </div>
      <section className="s-expand-reviews" aria-labelledby="s-expand-reviews-title">
        <h3 className="s-expand-reviews-title" id="s-expand-reviews-title">
          评价 <span>4.7 分 · 128 条</span>
        </h3>
        <ul className="s-expand-review-list">
          {reviews.map((review) => (
            <li key={review.name} className="s-expand-review">
              <div className="s-expand-author">
                <span className="s-expand-avatar-sm" role="img" aria-label={review.name}>
                  {review.initials}
                </span>
                <span className="s-expand-reviewer">{review.name}</span>
                <span className="s-expand-date">{review.date}</span>
              </div>
              <div className="s-expand-review-head">
                <span
                  className="s-expand-rating"
                  role="img"
                  aria-label={`${review.rating} 分，满分 5 分`}
                >
                  {[0, 1, 2, 3, 4].map((index) => (
                    <Star
                      key={index}
                      size={13}
                      className={index < review.rating ? "s-expand-star-on" : "s-expand-star-off"}
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <span className="s-expand-review-title">{review.title}</span>
              </div>
              <ExpandableText lines={2} moreLabel="展开全文" lessLabel="收起">
                {review.body}
              </ExpandableText>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const resizablePanelsCode = `<div className="s-expand-rz-demo">
  <div className="s-expand-rz-window">
    <ResizablePanels label="三栏布局" onLayoutChange={setShares}>
      <ResizablePanel id="sidebar" label="侧栏" defaultSize={24} minSize={96} collapsible className="s-expand-rz-side">
        <Pane label="侧栏" width={px(shares[0])} lines={[70, 52, 64]} />
      </ResizablePanel>
      <ResizablePanel id="content" label="内容" defaultSize={46} minSize={140}>
        <Pane label="内容" width={px(shares[1])} lines={[88, 76, 82, 54]} />
      </ResizablePanel>
      <ResizablePanel id="details" label="详情" defaultSize={30} minSize={120} className="s-expand-rz-side">
        <Pane label="详情" width={px(shares[2])} lines={[62, 80, 46]} />
      </ResizablePanel>
    </ResizablePanels>
  </div>
</div>`;

function PaneMock({ label, width, lines }: { label: string; width: string; lines: number[] }) {
  return (
    <div className="s-expand-rz-pane">
      <div className="s-expand-rz-top">
        <span className="s-expand-rz-label">{label}</span>
        <span className="s-expand-rz-width" aria-hidden="true">
          {width}
        </span>
      </div>
      <div className="s-expand-rz-lines" aria-hidden="true">
        {lines.map((lineWidth) => (
          <span
            key={lineWidth}
            className="s-expand-rz-line"
            style={{ width: `${lineWidth}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function ResizablePanelsDemo() {
  const windowRef = React.useRef<HTMLDivElement>(null);
  const [shares, setShares] = React.useState([24, 46, 30]);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const node = windowRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => {
      setWidth(node.clientWidth);
    });
    observer.observe(node);
    setWidth(node.clientWidth);
    return () => {
      observer.disconnect();
    };
  }, []);

  const px = (share: number) => (width ? `${Math.round((share / 100) * (width - 2))} px` : "");

  return (
    <div className="s-expand-rz-demo">
      <div className="s-expand-rz-window" ref={windowRef}>
        <ResizablePanels label="三栏布局" onLayoutChange={setShares}>
          <ResizablePanel
            id="sidebar"
            label="侧栏"
            defaultSize={24}
            minSize={96}
            collapsible
            className="s-expand-rz-side"
          >
            <PaneMock label="侧栏" width={px(shares[0])} lines={[70, 52, 64]} />
          </ResizablePanel>
          <ResizablePanel id="content" label="内容" defaultSize={46} minSize={140}>
            <PaneMock label="内容" width={px(shares[1])} lines={[88, 76, 82, 54]} />
          </ResizablePanel>
          <ResizablePanel
            id="details"
            label="详情"
            defaultSize={30}
            minSize={120}
            className="s-expand-rz-side"
          >
            <PaneMock label="详情" width={px(shares[2])} lines={[62, 80, 46]} />
          </ResizablePanel>
        </ResizablePanels>
      </div>
    </div>
  );
}

const activityItems = [
  { name: "林夏", initials: "林", action: "批准了「新手引导改版」", when: "2 分钟" },
  { name: "陈默", initials: "陈", action: "合并了「结算测试偶发失败」的修复", when: "9 分钟" },
  { name: "周宁", initials: "周", action: "分享了「九月留存报告」", when: "21 分钟" },
  { name: "金大伟", initials: "金", action: "轮换了预发环境的 API 密钥", when: "38 分钟" },
  { name: "苏晴", initials: "苏", action: "把供应商评审改到了周四", when: "1 小时" },
  { name: "贾斯敏", initials: "贾", action: "在「定价页 v3」留下 4 条评论", when: "1 小时" },
  { name: "王珂", initials: "王", action: "把工作节点扩到了 12 个", when: "2 小时" },
  { name: "许宁", initials: "许", action: "关闭了「北辰续约」", when: "3 小时" },
  { name: "韩雨薇", initials: "韩", action: "处理了 18 张支持工单", when: "4 小时" },
  { name: "马特奥", initials: "马", action: "把 iOS 4.12 发布到 TestFlight", when: "5 小时" },
  { name: "奈森", initials: "奈", action: "安排了 Q4 规划外出", when: "6 小时" },
  { name: "艾娃", initials: "艾", action: "上线了秋季邮件活动", when: "昨天" },
];

const roomItems = [
  { name: "客厅", note: "木梁，亚麻沙发", icon: Armchair },
  { name: "阳光房", note: "六人圆桌", icon: Sun },
  { name: "书房", note: "绿墙，胡桃木桌", icon: BookOpen },
  { name: "卧室", note: "条纹亚麻，橡木床", icon: BedDouble },
  { name: "阅读角", note: "扶手椅与脚凳", icon: Armchair },
  { name: "泳池屋", note: "玻璃墙，长泳池", icon: Waves },
];

const scrollAreaCode = `<div className="s-expand-scroll-demo">
  <section className="s-expand-panel" aria-labelledby="activity-title">
    <header className="s-expand-panel-head">
      <h3 className="s-expand-panel-title" id="activity-title">动态</h3>
    </header>
    <ScrollArea className="s-expand-list" label="团队动态">
      <ul className="s-expand-items">
        {activityItems.map((item) => (
          <li key={item.name} className="s-expand-item">
            <span className="s-expand-avatar" aria-hidden="true">{item.initials}</span>
            <p className="s-expand-text">
              <span className="s-expand-name">{item.name}</span> {item.action}
            </p>
            <span className="s-expand-when">{item.when}</span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  </section>
  <section className="s-expand-panel" aria-labelledby="rooms-title">
    <header className="s-expand-panel-head">
      <h3 className="s-expand-panel-title" id="rooms-title">房间</h3>
      <div className="s-expand-arrows">
        <button type="button" className="s-expand-arrow" aria-label="上一组房间" disabled={!edges.left} onClick={() => page(-1)}>
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <button type="button" className="s-expand-arrow" aria-label="下一组房间" disabled={!edges.right} onClick={() => page(1)}>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </header>
    <ScrollArea
      orientation="horizontal"
      snap="x mandatory"
      label="房间"
      viewportRef={railRef}
      onEdgeChange={setEdges}
    >
      <ul className="s-expand-rail">
        {roomItems.map((item) => (
          <li key={item.name} className="s-expand-room">
            <span className="s-expand-room-photo" aria-hidden="true">
              <item.icon size={40} strokeWidth={1.25} />
            </span>
            <span className="s-expand-room-name">{item.name}</span>
            <span className="s-expand-room-note">{item.note}</span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  </section>
</div>`;

function ScrollAreaDemo() {
  const railRef = React.useRef<HTMLDivElement>(null);
  const [edges, setEdges] = React.useState<ScrollAreaEdges>({
    top: false,
    bottom: false,
    left: false,
    right: false,
  });

  const page = (direction: -1 | 1) => {
    const node = railRef.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.round(node.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div className="s-expand-scroll-demo">
      <section className="s-expand-panel" aria-labelledby="s-expand-activity-title">
        <header className="s-expand-panel-head">
          <h3 className="s-expand-panel-title" id="s-expand-activity-title">
            动态
          </h3>
        </header>
        <ScrollArea className="s-expand-list" label="团队动态">
          <ul className="s-expand-items">
            {activityItems.map((item) => (
              <li key={item.name} className="s-expand-item">
                <span className="s-expand-avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <p className="s-expand-text">
                  <span className="s-expand-name">{item.name}</span> {item.action}
                </p>
                <span className="s-expand-when">{item.when}</span>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </section>
      <section className="s-expand-panel" aria-labelledby="s-expand-rooms-title">
        <header className="s-expand-panel-head">
          <h3 className="s-expand-panel-title" id="s-expand-rooms-title">
            房间
          </h3>
          <div className="s-expand-arrows">
            <button
              type="button"
              className="s-expand-arrow"
              aria-label="上一组房间"
              disabled={!edges.left}
              onClick={() => page(-1)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="s-expand-arrow"
              aria-label="下一组房间"
              disabled={!edges.right}
              onClick={() => page(1)}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </header>
        <ScrollArea
          orientation="horizontal"
          snap="x mandatory"
          label="房间"
          viewportRef={railRef}
          onEdgeChange={setEdges}
        >
          <ul className="s-expand-rail">
            {roomItems.map((item) => {
              const RoomIcon = item.icon;
              return (
                <li key={item.name} className="s-expand-room">
                  <span className="s-expand-room-photo" aria-hidden="true">
                    <RoomIcon size={40} strokeWidth={1.25} />
                  </span>
                  <span className="s-expand-room-name">{item.name}</span>
                  <span className="s-expand-room-note">{item.note}</span>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </section>
    </div>
  );
}

const dialogCode = `<div className="s-anchor-row">
  <Dialog>
    <DialogTrigger asChild>
      <Button>Review changes</Button>
    </DialogTrigger>
    <DialogContent title="Publish workspace" description="Your team will see these changes immediately.">
      <div className="s-stack-tight">
        <p className="s-demo-copy">Three files are ready to publish. You can still revise them later.</p>
        <div className="s-inline-actions">
          <DialogClose asChild>
            <Button variant="secondary">Keep editing</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Publish now</Button>
          </DialogClose>
        </div>
      </div>
    </DialogContent>
  </Dialog>
  <p className="s-demo-caption">Opens a focused decision surface</p>
</div>`;

function DialogDemo() {
  return (
    <div className="s-overlay-demo">
      <div className="s-anchor-row">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Review changes</Button>
          </DialogTrigger>
          <DialogContent
            title="Publish workspace"
            description="Your team will see these changes immediately."
          >
            <div className="s-stack-tight">
              <p className="s-demo-copy">
                Three files are ready to publish. You can still revise them later.
              </p>
              <div className="s-inline-actions">
                <DialogClose asChild>
                  <Button variant="secondary">Keep editing</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>Publish now</Button>
                </DialogClose>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        <p className="s-demo-caption">Opens a focused decision surface</p>
      </div>
    </div>
  );
}

const drawerCode = `<div className="s-drawer-stage" ref={setStage}>
  <Drawer>
    <DrawerTrigger asChild>
      <button type="button" className="s-quiet">Open details</button>
    </DrawerTrigger>
    <DrawerContent
      container={stage}
      side="right"
      title="Launch details"
      description="Northwind onboarding refresh"
    >
      <div className="s-drawer-body">
        <div className="s-detail"><span>Owner</span><span>Emma Collins</span></div>
        <div className="s-detail"><span>Due</span><span>Oct 16</span></div>
        <div className="s-detail"><span>Status</span><span>In review</span></div>
        <DrawerClose asChild>
          <Button className="s-drawer-done">Done</Button>
        </DrawerClose>
      </div>
    </DrawerContent>
  </Drawer>
</div>`;

function DrawerDemo() {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null);

  return (
    <div className="s-overlay-demo">
      <div className="s-drawer-stage" ref={setStage}>
        <Drawer>
          <DrawerTrigger asChild>
            <button type="button" className="s-quiet">
              Open details
            </button>
          </DrawerTrigger>
          <DrawerContent
            container={stage}
            side="right"
            title="Launch details"
            description="Northwind onboarding refresh"
          >
            <div className="s-drawer-body">
              <div className="s-detail">
                <span>Owner</span>
                <span>Emma Collins</span>
              </div>
              <div className="s-detail">
                <span>Due</span>
                <span>Oct 16</span>
              </div>
              <div className="s-detail">
                <span>Status</span>
                <span>In review</span>
              </div>
              <DrawerClose asChild>
                <Button className="s-drawer-done">Done</Button>
              </DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
}

const bottomSheetCode = `<div className="s-frame">
  <div className="s-frame-bar">
    <span className="s-frame-logo" />
    <span className="s-frame-nav"><span /><span /><span /></span>
    <span className="s-frame-avatar" />
  </div>
  <div className="s-frame-body">
    <div className="s-frame-head">
      <span className="s-frame-heading">
        <span className="s-frame-title" />
        <span className="s-frame-sub" />
      </span>
      <BottomSheet
        trigger={<Button variant="secondary">View trip details</Button>}
        title="Lisbon to Copenhagen"
        description="Fri 24 Oct · Flight TP 754"
        detents={[0.45, 0.92]}
      >
        <div className="s-sheet-body">
          <div className="s-sheet-times">
            <div className="s-sheet-leg">
              <span className="s-sheet-time">07:45</span>
              <span className="s-sheet-city">Lisbon, T1</span>
            </div>
            <span className="s-sheet-track">
              <span className="s-sheet-duration">3h 35m</span>
            </span>
            <div className="s-sheet-leg" data-align="end">
              <span className="s-sheet-time">12:20</span>
              <span className="s-sheet-city">Copenhagen, T3</span>
            </div>
          </div>
          <p className="s-sheet-status">
            <Check size={14} aria-hidden="true" />
            On time. Boarding 07:05 at gate B32.
          </p>
          <div className="s-sheet-facts">
            <div className="s-sheet-fact"><span>Seat</span><strong>14C</strong></div>
            <div className="s-sheet-fact"><span>Group</span><strong>3</strong></div>
            <div className="s-sheet-fact"><span>Bags</span><strong>1 × 23 kg</strong></div>
          </div>
          <div className="s-sheet-actions">
            <BottomSheetClose asChild><Button>Check in</Button></BottomSheetClose>
            <BottomSheetClose asChild><Button variant="secondary">Copy booking code</Button></BottomSheetClose>
          </div>
          <section className="s-sheet-section">
            <h4 className="s-sheet-heading">Itinerary</h4>
            <ol className="s-sheet-timeline">
              <li>
                <span className="s-sheet-timeline-time">05:50</span>
                <span className="s-sheet-timeline-body">
                  <strong>Leave Rua das Flores</strong>
                  <span className="s-sheet-copy">Taxi to the airport, about 25 min</span>
                </span>
              </li>
              <li>
                <span className="s-sheet-timeline-time">07:05</span>
                <span className="s-sheet-timeline-body">
                  <strong>Boarding at gate B32</strong>
                  <span className="s-sheet-copy">Group 3 boards from 07:20</span>
                </span>
              </li>
              <li>
                <span className="s-sheet-timeline-time">07:45</span>
                <span className="s-sheet-timeline-body">
                  <strong>Departs Lisbon</strong>
                  <span className="s-sheet-copy">Flight TP 754</span>
                </span>
              </li>
              <li>
                <span className="s-sheet-timeline-time">12:20</span>
                <span className="s-sheet-timeline-body">
                  <strong>Lands in Copenhagen</strong>
                  <span className="s-sheet-copy">Terminal 3</span>
                </span>
              </li>
              <li>
                <span className="s-sheet-timeline-time">12:50</span>
                <span className="s-sheet-timeline-body">
                  <strong>Bags at belt 4</strong>
                  <span className="s-sheet-copy">About 15 min after landing</span>
                </span>
              </li>
            </ol>
          </section>
        </div>
      </BottomSheet>
    </div>
    <div className="s-frame-blocks">
      <span /><span /><span /><span data-wide />
    </div>
  </div>
</div>`;

function BottomSheetDemo() {
  return (
    <div className="s-frame">
      <div className="s-frame-bar">
        <span className="s-frame-logo" />
        <span className="s-frame-nav">
          <span />
          <span />
          <span />
        </span>
        <span className="s-frame-avatar" />
      </div>
      <div className="s-frame-body">
        <div className="s-frame-head">
          <span className="s-frame-heading">
            <span className="s-frame-title" />
            <span className="s-frame-sub" />
          </span>
          <BottomSheet
            trigger={<Button variant="secondary">View trip details</Button>}
            title="Lisbon to Copenhagen"
            description="Fri 24 Oct · Flight TP 754"
            detents={[0.45, 0.92]}
          >
            <div className="s-sheet-body">
              <div className="s-sheet-times">
                <div className="s-sheet-leg">
                  <span className="s-sheet-time">07:45</span>
                  <span className="s-sheet-city">Lisbon, T1</span>
                </div>
                <span className="s-sheet-track">
                  <span className="s-sheet-duration">3h 35m</span>
                </span>
                <div className="s-sheet-leg" data-align="end">
                  <span className="s-sheet-time">12:20</span>
                  <span className="s-sheet-city">Copenhagen, T3</span>
                </div>
              </div>
              <p className="s-sheet-status">
                <Check size={14} aria-hidden="true" />
                On time. Boarding 07:05 at gate B32.
              </p>
              <div className="s-sheet-facts">
                <div className="s-sheet-fact">
                  <span>Seat</span>
                  <strong>14C</strong>
                </div>
                <div className="s-sheet-fact">
                  <span>Group</span>
                  <strong>3</strong>
                </div>
                <div className="s-sheet-fact">
                  <span>Bags</span>
                  <strong>1 × 23 kg</strong>
                </div>
              </div>
              <div className="s-sheet-actions">
                <BottomSheetClose asChild>
                  <Button>Check in</Button>
                </BottomSheetClose>
                <BottomSheetClose asChild>
                  <Button variant="secondary">Copy booking code</Button>
                </BottomSheetClose>
              </div>
              <section className="s-sheet-section">
                <h4 className="s-sheet-heading">Itinerary</h4>
                <ol className="s-sheet-timeline">
                  <li>
                    <span className="s-sheet-timeline-time">05:50</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Leave Rua das Flores</strong>
                      <span className="s-sheet-copy">Taxi to the airport, about 25 min</span>
                    </span>
                  </li>
                  <li>
                    <span className="s-sheet-timeline-time">07:05</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Boarding at gate B32</strong>
                      <span className="s-sheet-copy">Group 3 boards from 07:20</span>
                    </span>
                  </li>
                  <li>
                    <span className="s-sheet-timeline-time">07:45</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Departs Lisbon</strong>
                      <span className="s-sheet-copy">Flight TP 754</span>
                    </span>
                  </li>
                  <li>
                    <span className="s-sheet-timeline-time">12:20</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Lands in Copenhagen</strong>
                      <span className="s-sheet-copy">Terminal 3</span>
                    </span>
                  </li>
                  <li>
                    <span className="s-sheet-timeline-time">12:50</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Bags at belt 4</strong>
                      <span className="s-sheet-copy">About 15 min after landing</span>
                    </span>
                  </li>
                </ol>
              </section>
            </div>
          </BottomSheet>
        </div>
        <div className="s-frame-blocks">
          <span />
          <span />
          <span />
          <span data-wide />
        </div>
      </div>
    </div>
  );
}

const popoverCode = `<div className="s-anchor-row">
  <PopoverPanel>
    <PopoverTrigger asChild>
      <button type="button" className="s-anchor">
        <CircleHelp size={15} aria-hidden="true" />
        Why this status?
      </button>
    </PopoverTrigger>
    <PopoverContent side="bottom" avoidCollisions={false}>
      <div className="s-popover-body">
        <p className="s-demo-strong">Ready for review</p>
        <p className="s-demo-copy">All required checks passed. Invite a teammate when you want a second pair of eyes.</p>
        <PopoverClose asChild>
          <Button variant="secondary" size="sm">Got it</Button>
        </PopoverClose>
      </div>
    </PopoverContent>
  </PopoverPanel>
  <p className="s-demo-caption">Anchored context stays close to its trigger</p>
</div>`;

function PopoverDemo() {
  return (
    <div className="s-overlay-demo">
      <div className="s-anchor-row">
        <PopoverPanel>
          <PopoverTrigger asChild>
            <button type="button" className="s-anchor">
              <CircleHelp size={15} aria-hidden="true" />
              Why this status?
            </button>
          </PopoverTrigger>
          <PopoverContent side="bottom" avoidCollisions={false}>
            <div className="s-popover-body">
              <p className="s-demo-strong">Ready for review</p>
              <p className="s-demo-copy">
                All required checks passed. Invite a teammate when you want a second pair of eyes.
              </p>
              <PopoverClose asChild>
                <Button variant="secondary" size="sm">
                  Got it
                </Button>
              </PopoverClose>
            </div>
          </PopoverContent>
        </PopoverPanel>
        <p className="s-demo-caption">Anchored context stays close to its trigger</p>
      </div>
    </div>
  );
}

const hoverCardPerson = {
  name: "Jasmine Brooks",
  avatar: "/avatars/jasmine.svg",
  role: "Engineering manager, Billing",
  bio: "Leads the billing team of seven. Runs the Tuesday launch review.",
  stats: [
    { label: "Reports", value: 7 },
    { label: "Launches this year", value: 18 },
  ],
  meta: (
    <>
      <Clock size={12} aria-hidden="true" />
      2:58 am in Toronto
    </>
  ),
};

const hoverCardCode = `const person = {
  name: "Jasmine Brooks",
  avatar: "/avatars/jasmine.svg",
  role: "Engineering manager, Billing",
  bio: "Leads the billing team of seven. Runs the Tuesday launch review.",
  stats: [
    { label: "Reports", value: 7 },
    { label: "Launches this year", value: 18 },
  ],
  meta: <><Clock size={12} />2:58 am in Toronto</>,
};

<HoverCard content={<HoverCardProfile {...person} />}>
  <button type="button" className="s-mention">
    <img className="s-avatar" src="/avatars/jasmine.svg" alt="" />
    Jasmine Brooks
  </button>
</HoverCard>`;

function HoverCardDemo() {
  return (
    <div className="s-overlay-demo">
      <HoverCard content={<HoverCardProfile {...hoverCardPerson} />}>
        <button type="button" className="s-mention">
          <img className="s-avatar" src="/avatars/jasmine.svg" alt="" />
          Jasmine Brooks
        </button>
      </HoverCard>
    </div>
  );
}

const tooltipCode = `<Tooltip content="Only workspace members can see this project">
  <button type="button" className="s-icon-button" aria-label="Project visibility">
    <CircleHelp size={16} />
  </button>
</Tooltip>
<p className="s-demo-caption">Hover or focus the icon.</p>`;

function TooltipDemo() {
  return (
    <div className="s-overlay-demo">
      <Tooltip content="Only workspace members can see this project">
        <button type="button" className="s-icon-button" aria-label="Project visibility">
          <CircleHelp size={16} />
        </button>
      </Tooltip>
      <p className="s-demo-caption">Hover or focus the icon.</p>
    </div>
  );
}

const confirmPopoverCode = `const [failNext, setFailNext] = React.useState(false);
const [log, setLog] = React.useState("Nothing has changed yet");

async function run(step: (value: number) => void) {
  for (let index = 1; index <= 3; index += 1) {
    await new Promise((resolve) => setTimeout(resolve, 240));
    step(index / 3);
  }
}

<section className="s-settings-card">
  <h3 className="s-settings-title">Atlas settings</h3>
  <div className="s-settings-row">
    <img className="s-avatar s-avatar-lg" src="/avatars/jordan.svg" alt="" />
    <div className="s-settings-text">
      <span className="s-settings-name">Jordan Reyes</span>
      <span className="s-settings-meta">Editor · jordan@atlas.dev</span>
    </div>
    <ConfirmPopover
      align="end"
      side="bottom"
      icon={<UserMinus size={16} />}
      title="Remove Jordan from Atlas?"
      description="Jordan loses access to the project and its three environments right away. You can invite them again later."
      cancelLabel="Cancel"
      confirmLabel="Remove"
      pendingLabel="Removing…"
      successLabel="Removed"
      errorTitle="Could not remove Jordan"
      onConfirm={async ({ setProgress }) => {
        const shouldFail = failNext;
        setFailNext(false);
        await run(setProgress);
        if (shouldFail) throw new Error("Network connection lost. Try again.");
        setLog("Removed Jordan from Atlas");
      }}
    >
      Remove
    </ConfirmPopover>
  </div>
  <div className="s-settings-row">
    <div className="s-settings-text">
      <span className="s-settings-name">Delete project</span>
      <span className="s-settings-meta">14 deployments, 3 environments and all logs</span>
    </div>
    <ConfirmPopover
      align="end"
      side="bottom"
      icon={<Trash2 size={16} />}
      title="Delete Atlas?"
      description="All 14 deployments, 3 environments and every log will be removed. This can't be undone."
      cancelLabel="Cancel"
      confirmText="Atlas"
      confirmLabel="Delete project"
      pendingLabel="Deleting…"
      successLabel="Deleted"
      errorTitle="Could not delete Atlas"
      onConfirm={async ({ setProgress }) => {
        const shouldFail = failNext;
        setFailNext(false);
        await run(setProgress);
        if (shouldFail) throw new Error("Network connection lost. Try again.");
        setLog("Deleted Atlas and all its deployments");
      }}
    >
      Delete
    </ConfirmPopover>
  </div>
</section>
<div className="s-settings-footer">
  <Switch label="Fail the next attempt" checked={failNext} onCheckedChange={setFailNext} />
  <p className="s-settings-log" role="status" aria-live="polite">{log}</p>
</div>`;

function ConfirmPopoverDemo() {
  const [failNext, setFailNext] = React.useState(false);
  const [log, setLog] = React.useState("Nothing has changed yet");

  async function run(step: (value: number) => void) {
    for (let index = 1; index <= 3; index += 1) {
      await new Promise((resolve) => setTimeout(resolve, 240));
      step(index / 3);
    }
  }

  return (
    <div className="s-settings-demo">
      <section className="s-settings-card">
        <h3 className="s-settings-title">Atlas settings</h3>
        <div className="s-settings-row">
          <img className="s-avatar s-avatar-lg" src="/avatars/jordan.svg" alt="" />
          <div className="s-settings-text">
            <span className="s-settings-name">Jordan Reyes</span>
            <span className="s-settings-meta">Editor · jordan@atlas.dev</span>
          </div>
          <ConfirmPopover
            align="end"
            side="bottom"
            icon={<UserMinus size={16} />}
            title="Remove Jordan from Atlas?"
            description="Jordan loses access to the project and its three environments right away. You can invite them again later."
            cancelLabel="Cancel"
            confirmLabel="Remove"
            pendingLabel="Removing…"
            successLabel="Removed"
            errorTitle="Could not remove Jordan"
            onConfirm={async ({ setProgress }) => {
              const shouldFail = failNext;
              setFailNext(false);
              await run(setProgress);
              if (shouldFail) throw new Error("Network connection lost. Try again.");
              setLog("Removed Jordan from Atlas");
            }}
          >
            Remove
          </ConfirmPopover>
        </div>
        <div className="s-settings-row">
          <div className="s-settings-text">
            <span className="s-settings-name">Delete project</span>
            <span className="s-settings-meta">
              14 deployments, 3 environments and all logs
            </span>
          </div>
          <ConfirmPopover
            align="end"
            side="bottom"
            icon={<Trash2 size={16} />}
            title="Delete Atlas?"
            description="All 14 deployments, 3 environments and every log will be removed. This can't be undone."
            cancelLabel="Cancel"
            confirmText="Atlas"
            confirmLabel="Delete project"
            pendingLabel="Deleting…"
            successLabel="Deleted"
            errorTitle="Could not delete Atlas"
            onConfirm={async ({ setProgress }) => {
              const shouldFail = failNext;
              setFailNext(false);
              await run(setProgress);
              if (shouldFail) throw new Error("Network connection lost. Try again.");
              setLog("Deleted Atlas and all its deployments");
            }}
          >
            Delete
          </ConfirmPopover>
        </div>
      </section>
      <div className="s-settings-footer">
        <Switch
          label="Fail the next attempt"
          checked={failNext}
          onCheckedChange={setFailNext}
        />
        <p className="s-settings-log" role="status" aria-live="polite">
          {log}
        </p>
      </div>
    </div>
  );
}

const shareAccessCode = `const [open, setOpen] = React.useState(true);

<div className="s-share-demo">
  <div className="s-share-bar">
    <span className="s-share-doc"><FileText size={18} /></span>
    <span className="s-share-name">Q3 launch plan</span>
    <button
      type="button"
      className="s-share-action"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
    >
      <Share2 size={16} aria-hidden="true" />
      Share
    </button>
  </div>
  <div className="s-share-stage">
    <div className="s-share-popover" data-open={open} aria-hidden={!open} inert={!open || undefined}>
      <ShareAccess
        title="Q3 launch plan"
        defaultMembers={[
          { id: "jasmine", email: "jasmine.brooks@fieldwork.example", name: "Jasmine Brooks", src: "/avatars/jasmine.svg", role: "owner" },
          { id: "nathan", email: "nathan.cole@fieldwork.example", name: "Nathan Cole", src: "/avatars/nathan.svg", role: "editor" },
          { id: "chloe", email: "chloe.nguyen@fieldwork.example", name: "Chloe Nguyen", src: "/avatars/chloe.svg", role: "commenter" },
          { id: "daniel", email: "daniel.kim@fieldwork.example", name: "Daniel Kim", role: "viewer" },
        ]}
        directory={[
          { email: "maya.chen@fieldwork.example", name: "Maya Chen" },
          { email: "liam.ortiz@fieldwork.example", name: "Liam Ortiz" },
          { email: "sara.park@fieldwork.example", name: "Sara Park" },
        ]}
        link="https://ui.orabit.net/d/q3-launch-plan"
        selfId="jasmine"
        onInvite={() => new Promise((resolve) => setTimeout(resolve, 900))}
        onCopyLink={() => new Promise((resolve) => setTimeout(resolve, 400))}
        onDone={() => setOpen(false)}
      />
    </div>
  </div>
</div>`;

function ShareAccessDemo() {
  const [open, setOpen] = React.useState(true);

  return (
    <div className="s-share-demo">
      <div className="s-share-bar">
        <span className="s-share-doc">
          <FileText size={18} />
        </span>
        <span className="s-share-name">Q3 launch plan</span>
        <button
          type="button"
          className="s-share-action"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Share2 size={16} aria-hidden="true" />
          Share
        </button>
      </div>
      <div className="s-share-stage">
        <div
          className="s-share-popover"
          data-open={open}
          aria-hidden={!open}
          inert={!open || undefined}
        >
          <ShareAccess
            title="Q3 launch plan"
            defaultMembers={[
              { id: "jasmine", email: "jasmine.brooks@fieldwork.example", name: "Jasmine Brooks", src: "/avatars/jasmine.svg", role: "owner" },
              { id: "nathan", email: "nathan.cole@fieldwork.example", name: "Nathan Cole", src: "/avatars/nathan.svg", role: "editor" },
              { id: "chloe", email: "chloe.nguyen@fieldwork.example", name: "Chloe Nguyen", src: "/avatars/chloe.svg", role: "commenter" },
              { id: "daniel", email: "daniel.kim@fieldwork.example", name: "Daniel Kim", role: "viewer" },
            ]}
            directory={[
              { email: "maya.chen@fieldwork.example", name: "Maya Chen" },
              { email: "liam.ortiz@fieldwork.example", name: "Liam Ortiz" },
              { email: "sara.park@fieldwork.example", name: "Sara Park" },
            ]}
            link="https://ui.orabit.net/d/q3-launch-plan"
            selfId="jasmine"
            onInvite={() => new Promise((resolve) => setTimeout(resolve, 900))}
            onCopyLink={() => new Promise((resolve) => setTimeout(resolve, 400))}
            onDone={() => setOpen(false)}
          />
        </div>
      </div>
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

  switch: [
    {
      title: "通知设置",
      code: switchCode,
      node: <SwitchDemo />,
    },
  ],

  checkbox: [
    {
      title: "复选与半选",
      code: checkboxCode,
      node: <CheckboxDemo />,
    },
  ],

  "radio-group": [
    {
      title: "可见的单选",
      code: radioGroupCode,
      node: <RadioGroupDemo />,
    },
  ],

  "radio-cards": [
    {
      title: "带说明的选项卡片",
      code: radioCardsCode,
      node: <RadioCardsDemo />,
    },
  ],

  "segmented-control": [
    {
      title: "视图切换",
      code: segmentedControlCode,
      node: <SegmentedControlDemo />,
    },
    {
      title: "等分宽度",
      code: segmentedControlFullCode,
      node: <SegmentedControlFullDemo />,
    },
  ],

  rating: [
    {
      title: "五星评分",
      code: ratingCode,
      node: <RatingDemo />,
    },
  ],

  "toggle-group": [
    {
      title: "文本样式工具条",
      code: toggleGroupCode,
      node: <ToggleGroupDemo />,
    },
    {
      title: "多选对齐",
      code: toggleGroupMultipleCode,
      node: <ToggleGroupMultipleDemo />,
    },
  ],

  "billing-toggle": [
    {
      title: "按月与按年",
      code: billingToggleCode,
      node: <BillingToggleDemo />,
    },
  ],

  slider: [
    {
      title: "单值",
      code: sliderCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <Slider
            label="缩放"
            min={50}
            max={200}
            defaultValue={120}
            format={(value) => `${value}%`}
          />
        </div>
      ),
    },
    {
      title: "价格区间与刻度",
      code: sliderRangeCode,
      node: <SliderRangeDemo />,
    },
    {
      title: "禁用",
      code: sliderDisabledCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <Slider label="已锁定" defaultValue={40} disabled />
        </div>
      ),
    },
  ],

  "elastic-slider": [
    {
      title: "单值",
      code: elasticSliderCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <ElasticSlider
            label="亮度"
            defaultValue={65}
            format={(value) => `${value}%`}
          />
        </div>
      ),
    },
    {
      title: "带卡点",
      code: elasticSliderMarksCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <ElasticSlider
            label="强度"
            defaultValue={40}
            marks={[
              { value: 0, label: "关闭" },
              { value: 50, label: "中" },
              { value: 100, label: "满" },
            ]}
          />
        </div>
      ),
    },
  ],

  "range-histogram-slider": [
    {
      title: "价格分布区间",
      code: rangeHistogramSliderCode,
      node: (
        <div style={{ width: "100%", maxWidth: 420 }}>
          <RangeHistogramSlider
            label="价格"
            data={prices}
            min={0}
            max={900}
            step={10}
            defaultValue={[300, 700]}
            format={(value) => `¥${value}`}
          />
        </div>
      ),
    },
  ],

  "ruler-slider": [
    {
      title: "带单位的单值",
      code: rulerSliderCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <RulerSlider
            label="身高"
            min={120}
            max={220}
            defaultValue={172}
            unit="cm"
          />
        </div>
      ),
    },
    {
      title: "更密的刻度",
      code: rulerSliderDurationCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <RulerSlider
            label="专注时长"
            min={0}
            max={60}
            majorEvery={5}
            spacing={14}
            defaultValue={25}
            unit="分钟"
          />
        </div>
      ),
    },
  ],

  "window-range": [
    {
      title: "报表时间窗口",
      code: windowRangeCode,
      node: <WindowRangeDemo />,
    },
  ],

  "lens-range": [
    {
      title: "带参考值的区间",
      code: lensRangeCode,
      node: <LensRangeDemo />,
    },
  ],

  calendar: [
    {
      title: "选择日期",
      code: pickerCalendarCode,
      node: <PickerCalendarDemo />,
    },
  ],

  "date-picker": [
    {
      title: "日期字段",
      code: pickerDateCode,
      node: <PickerDateDemo />,
    },
  ],

  "date-range-picker": [
    {
      title: "报表区间",
      code: pickerRangeCode,
      node: <PickerRangeDemo />,
    },
  ],

  "time-picker": [
    {
      title: "时刻字段",
      code: pickerTimeCode,
      node: <PickerTimeDemo />,
    },
  ],

  "color-picker": [
    {
      title: "强调色",
      code: pickerColorCode,
      node: <PickerColorDemo />,
    },
  ],

  "emoji-picker": [
    {
      title: "聊天输入框",
      code: pickerEmojiCode,
      node: <PickerEmojiDemo />,
    },
  ],

  "rich-text-editor": [
    {
      title: "编辑与输出",
      code: richTextDemoCode,
      node: <RichTextDemo />,
    },
  ],

  "signature-pad": [
    {
      title: "合同签署",
      code: signatureContractCode,
      node: <SignatureContractDemo />,
    },
  ],

  "file-dropzone": [
    {
      title: "附件上传",
      code: dropAttachmentCode,
      node: <DropAttachmentDemo />,
    },
  ],

  "avatar-upload": [
    {
      title: "个人资料",
      code: avatarProfileCode,
      node: <AvatarProfileDemo />,
    },
  ],

  tabs: [
    {
      title: "项目设置",
      code: tabsCode,
      node: <TabsDemo />,
    },
  ],

  breadcrumb: [
    {
      title: "项目层级",
      code: breadcrumbCode,
      node: <BreadcrumbDemo />,
    },
  ],

  pagination: [
    {
      title: "项目分页",
      code: paginationCode,
      node: <PaginationDemo />,
    },
  ],

  "mega-menu-morph": [
    {
      title: "站点页头",
      code: megaMenuCode,
      node: <MegaMenuDemo />,
      block: true,
    },
  ],

  "toc-progress": [
    {
      title: "文章目录",
      code: tocProgressCode,
      node: <TocProgressDemo />,
      block: true,
    },
  ],

  accordion: [
    {
      title: "常见问题",
      code: accordionFaqCode,
      node: <AccordionFaqDemo />,
    },
  ],

  "expandable-card": [
    {
      title: "方案卡片",
      code: expandableCardCode,
      node: <ExpandableCardDemo />,
    },
  ],

  "expandable-text": [
    {
      title: "产品详情",
      code: expandableTextCode,
      node: <ExpandableTextDemo />,
    },
  ],

  "resizable-panels": [
    {
      title: "三栏布局",
      code: resizablePanelsCode,
      node: <ResizablePanelsDemo />,
      block: true,
    },
  ],

  "scroll-area": [
    {
      title: "动态与房间",
      code: scrollAreaCode,
      node: <ScrollAreaDemo />,
    },
  ],

  dialog: [
    {
      title: "查看改动",
      block: true,
      code: dialogCode,
      node: <DialogDemo />,
    },
  ],

  drawer: [
    {
      title: "查看详情",
      block: true,
      code: drawerCode,
      node: <DrawerDemo />,
    },
  ],

  "bottom-sheet": [
    {
      title: "行程详情",
      block: true,
      code: bottomSheetCode,
      node: <BottomSheetDemo />,
    },
  ],

  popover: [
    {
      title: "为什么是这个状态？",
      block: true,
      code: popoverCode,
      node: <PopoverDemo />,
    },
  ],

  "hover-card": [
    {
      title: "Jasmine Brooks",
      block: true,
      code: hoverCardCode,
      node: <HoverCardDemo />,
    },
  ],

  tooltip: [
    {
      title: "项目可见性",
      block: true,
      code: tooltipCode,
      node: <TooltipDemo />,
    },
  ],

  "confirm-popover": [
    {
      title: "Atlas 设置",
      block: true,
      code: confirmPopoverCode,
      node: <ConfirmPopoverDemo />,
    },
  ],

  "share-access": [
    {
      title: "Q3 launch plan",
      block: true,
      code: shareAccessCode,
      node: <ShareAccessDemo />,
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
