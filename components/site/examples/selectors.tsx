"use client";

import * as React from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react";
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

import type { Example } from "./types";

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

export const selectorsExamples: Record<string, Example[]> = {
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

};
