"use client";

import * as React from "react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Circle,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CircleDotDashed,
  CircleX,
  Italic,
  Minus,
  OctagonAlert,
  Package,
  SignalHigh,
  SignalLow,
  SignalMedium,
  Store,
  Truck,
  Underline,
  UserRound,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type Transition } from "motion/react";
import { Button } from "@/components/uiora/button/button";
import { Select } from "@/components/uiora/select/select";
import { Combobox } from "@/components/uiora/combobox/combobox";
import { MultiSelect } from "@/components/uiora/multi-select/multi-select";
import { MorphSelect } from "@/components/uiora/morph-select/morph-select";
import { ChipGroup } from "@/components/uiora/chip-group/chip-group";
import { Switch } from "@/components/uiora/switch/switch";
import { Checkbox } from "@/components/uiora/checkbox/checkbox";
import { RadioGroup } from "@/components/uiora/radio-group/radio-group";
import { RadioCards } from "@/components/uiora/radio-cards/radio-cards";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";
import { Rating } from "@/components/uiora/rating/rating";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/uiora/toggle-group/toggle-group";
import {
  BillingPrice,
  BillingToggle,
} from "@/components/uiora/billing-toggle/billing-toggle";
import { Textarea } from "@/components/uiora/textarea/textarea";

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

const iconProps = { size: 16, strokeWidth: 1.75 } as const;

const people = {
  "emma-collins": "Emma Collins",
  "marcus-johnson": "Marcus Johnson",
  "jasmine-brooks": "Jasmine Brooks",
  "olivia-bennett": "Olivia Bennett",
  "daniel-kim": "Daniel Kim",
  "jordan-reyes": "Jordan Reyes",
  "mateo-alvarez": "Mateo Alvarez",
  "nathan-cole": "Nathan Cole",
  "hannah-walsh": "Hannah Walsh",
} as const;

const personRoles: Record<keyof typeof people, string> = {
  "emma-collins": "Product designer",
  "marcus-johnson": "Frontend engineer",
  "jasmine-brooks": "Design lead",
  "olivia-bennett": "Platform engineer",
  "daniel-kim": "Backend engineer",
  "jordan-reyes": "Support specialist",
  "mateo-alvarez": "Mobile engineer",
  "nathan-cole": "Engineering manager",
  "hannah-walsh": "Customer success",
};

function personOption(id: keyof typeof people, extra?: Record<string, unknown>) {
  return {
    value: id,
    label: people[id],
    icon: (
      <img
        src={`/media/people/${id}.svg`}
        alt=""
        width={40}
        height={40}
        aria-hidden="true"
      />
    ),
    keywords: personRoles[id],
    ...extra,
  };
}

const morphStatusItems = [
  {
    label: "Open",
    options: [
      {
        value: "backlog",
        label: "Backlog",
        icon: <CircleDashed {...iconProps} aria-hidden="true" />,
      },
      {
        value: "todo",
        label: "Todo",
        icon: <Circle {...iconProps} aria-hidden="true" />,
      },
      {
        value: "in-progress",
        label: "In progress",
        icon: <CircleDotDashed {...iconProps} aria-hidden="true" />,
      },
      {
        value: "in-review",
        label: "In review",
        icon: <CircleDot {...iconProps} aria-hidden="true" />,
      },
    ],
  },
  {
    label: "Closed",
    options: [
      {
        value: "done",
        label: "Done",
        icon: <CircleCheck {...iconProps} aria-hidden="true" />,
      },
      {
        value: "canceled",
        label: "Canceled",
        icon: <CircleX {...iconProps} aria-hidden="true" />,
      },
    ],
  },
];

const morphPriorityItems = [
  {
    value: "none",
    label: "No priority",
    icon: <Minus {...iconProps} aria-hidden="true" />,
  },
  {
    value: "urgent",
    label: "Urgent",
    icon: <OctagonAlert {...iconProps} aria-hidden="true" />,
  },
  {
    value: "high",
    label: "High",
    icon: <SignalHigh {...iconProps} aria-hidden="true" />,
  },
  {
    value: "medium",
    label: "Medium",
    icon: <SignalMedium {...iconProps} aria-hidden="true" />,
  },
  {
    value: "low",
    label: "Low",
    icon: <SignalLow {...iconProps} aria-hidden="true" />,
  },
];

const morphAssigneeItems = [
  {
    value: "unassigned",
    label: "Unassigned",
    icon: <UserRound {...iconProps} aria-hidden="true" />,
  },
  { label: "Design", options: [personOption("emma-collins"), personOption("jasmine-brooks")] },
  {
    label: "Engineering",
    options: [
      personOption("marcus-johnson", { meta: "3 open" }),
      personOption("olivia-bennett", { meta: "5 open" }),
      personOption("daniel-kim", { meta: "1 open" }),
      personOption("mateo-alvarez", { meta: "4 open" }),
      personOption("nathan-cole", { meta: "Away", disabled: true }),
    ],
  },
  {
    label: "Support",
    options: [personOption("hannah-walsh"), personOption("jordan-reyes")],
  },
];

const morphSelectCode = `<article className="s-morph-card">
  <header className="s-morph-head">
    <h3 className="s-morph-title">Checkout button stalls on Safari 17</h3>
    <p className="s-morph-body">
      Tapping Pay leaves the spinner running after the card is approved.
    </p>
  </header>
  <dl className="s-morph-properties">
    <div className="s-morph-row">
      <dt>Status</dt>
      <dd>
        <MorphSelect
          label="Status"
          hideLabel
          items={statusItems}
          defaultValue="in-progress"
          align="end"
          panelWidth={232}
          onValueChange={log("status")}
        />
      </dd>
    </div>
    <div className="s-morph-row">
      <dt>Assignee</dt>
      <dd>
        <MorphSelect
          label="Assignee"
          hideLabel
          items={assigneeItems}
          defaultValue="marcus-johnson"
          align="end"
          panelWidth={264}
          searchPlaceholder="Find a teammate"
          onValueChange={log("assignee")}
        />
      </dd>
    </div>
    <div className="s-morph-row">
      <dt>Priority</dt>
      <dd>
        <MorphSelect
          label="Priority"
          hideLabel
          items={priorityItems}
          defaultValue="high"
          align="end"
          panelWidth={208}
          onValueChange={log("priority")}
        />
      </dd>
    </div>
  </dl>
  <ol className="s-morph-log" aria-label="Activity" aria-live="polite">
    <AnimatePresence mode="popLayout" initial={false}>
      {activity.map((entry) => (
        <motion.li key={entry.id} layout className="s-morph-entry">
          {entry.text}
        </motion.li>
      ))}
    </AnimatePresence>
  </ol>
</article>`;

function MorphSelectDemo() {
  const reduced = useReducedMotion();
  const [activity, setActivity] = React.useState([
    { id: 0, text: "Emma Collins opened this issue" },
  ]);

  const log =
    (field: string) =>
    (_value: string, option: { label: string }) => {
      setActivity((previous) => [
        {
          id: (previous[0]?.id ?? 0) + 1,
          text: `You set ${field} to ${option.label}`,
        },
        ...previous,
      ].slice(0, 3));
    };

  return (
    <div className="s-morph-stage">
      <article className="s-morph-card">
        <header className="s-morph-head">
          <h3 className="s-morph-title">Checkout button stalls on Safari 17</h3>
          <p className="s-morph-body">
            Tapping Pay leaves the spinner running after the card is approved.
            Reproduced on iOS and macOS.
          </p>
        </header>
        <dl className="s-morph-properties">
          <div className="s-morph-row">
            <dt aria-hidden="true">Status</dt>
            <dd>
              <MorphSelect
                label="Status"
                hideLabel
                items={morphStatusItems}
                defaultValue="in-progress"
                align="end"
                panelWidth={232}
                onValueChange={log("status")}
              />
            </dd>
          </div>
          <div className="s-morph-row">
            <dt aria-hidden="true">Assignee</dt>
            <dd>
              <MorphSelect
                label="Assignee"
                hideLabel
                items={morphAssigneeItems}
                defaultValue="marcus-johnson"
                align="end"
                panelWidth={264}
                searchPlaceholder="Find a teammate"
                onValueChange={log("assignee")}
              />
            </dd>
          </div>
          <div className="s-morph-row">
            <dt aria-hidden="true">Priority</dt>
            <dd>
              <MorphSelect
                label="Priority"
                hideLabel
                items={morphPriorityItems}
                defaultValue="high"
                align="end"
                panelWidth={208}
                onValueChange={log("priority")}
              />
            </dd>
          </div>
        </dl>
        <ol className="s-morph-log" aria-label="Activity" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {activity.map((entry) => (
              <motion.li
                key={entry.id}
                layout={!reduced}
                className="s-morph-entry"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                transition={
                  reduced
                    ? { duration: 0.15 }
                    : { type: "spring", stiffness: 380, damping: 34 }
                }
              >
                {entry.text}
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </article>
    </div>
  );
}

const topicOptions = [
  "Typography",
  "Color",
  "Motion",
  "Accessibility",
  "Layout",
  "Components",
  "Icons",
  "Research",
  "Prototyping",
  "Design tokens",
  "Illustration",
].map((topic) => ({ value: topic, label: topic }));

const resources = [
  { title: "Type scale for dense dashboards", author: "Emma Collins", kind: "Guide", topics: ["Typography", "Layout"] },
  { title: "Variable fonts in product UI", author: "Marcus Johnson", kind: "Video", topics: ["Typography"] },
  { title: "Choosing an accessible accent", author: "Ava Mitchell", kind: "Guide", topics: ["Color", "Accessibility"] },
  { title: "OKLCH palettes, explained", author: "Sofia Ramirez", kind: "Guide", topics: ["Color", "Design tokens"] },
  { title: "Spring motion cheat sheet", author: "Jasmine Brooks", kind: "Template", topics: ["Motion"] },
  { title: "Reduced motion patterns", author: "Ava Mitchell", kind: "Guide", topics: ["Motion", "Accessibility"] },
  { title: "Focus states that survive dark mode", author: "Emma Collins", kind: "Kit", topics: ["Accessibility", "Components"] },
  { title: "Twelve-column grid for marketing pages", author: "Marcus Johnson", kind: "Template", topics: ["Layout"] },
  { title: "Icon stroke and optical size", author: "Sofia Ramirez", kind: "Guide", topics: ["Icons"] },
  { title: "Command menu anatomy", author: "Jasmine Brooks", kind: "Kit", topics: ["Components"] },
  { title: "Interviewing power users", author: "Ava Mitchell", kind: "Guide", topics: ["Research"] },
  { title: "Prototyping gestures in Framer", author: "Marcus Johnson", kind: "Video", topics: ["Prototyping", "Motion"] },
  { title: "Token naming conventions", author: "Sofia Ramirez", kind: "Guide", topics: ["Design tokens"] },
  { title: "Spot illustrations in two weights", author: "Emma Collins", kind: "Kit", topics: ["Illustration", "Icons"] },
  { title: "Empty states that teach", author: "Jasmine Brooks", kind: "Guide", topics: ["Components", "Illustration"] },
  { title: "Diary studies on a budget", author: "Ava Mitchell", kind: "Template", topics: ["Research"] },
  { title: "Line length and reading comfort", author: "Emma Collins", kind: "Guide", topics: ["Typography", "Accessibility"] },
  { title: "Dark mode surface ramps", author: "Sofia Ramirez", kind: "Kit", topics: ["Color"] },
  { title: "Responsive tables", author: "Marcus Johnson", kind: "Guide", topics: ["Layout", "Components"] },
  { title: "Clickable prototype checklist", author: "Jasmine Brooks", kind: "Template", topics: ["Prototyping"] },
  { title: "Scroll-linked motion without jank", author: "Marcus Johnson", kind: "Video", topics: ["Motion"] },
  { title: "Contrast audit sheet", author: "Ava Mitchell", kind: "Template", topics: ["Accessibility", "Color"] },
  { title: "Icon grid templates", author: "Sofia Ramirez", kind: "Template", topics: ["Icons"] },
  { title: "Usability test script", author: "Emma Collins", kind: "Template", topics: ["Research", "Prototyping"] },
];

const chipMatchOptions = [
  { value: "any", label: "Any topic" },
  { value: "one", label: "One topic" },
];

const chipGroupCode = `<ChipGroup
  label="Topics"
  options={topicOptions}
  value={topics}
  onValueChange={setTopics}
  multiple={match === "any"}
  maxVisible={6}
/>
<motion.div className="s-chip-list-frame" animate={{ height }}>
  <ul className="s-chip-list" aria-label="Matching resources">
    {visible.map((resource) => (
      <motion.li key={resource.title} layout="position" className="s-chip-row">
        <span className="s-chip-row-title">{resource.title}</span>
        <span className="s-chip-row-meta">
          {resource.author} · {resource.kind}
        </span>
      </motion.li>
    ))}
    {rest > 0 && (
      <motion.li className="s-chip-row s-chip-rest" layout="position">
        +<span className="s-chip-inline-count">{rest}</span> more
      </motion.li>
    )}
  </ul>
</motion.div>
<div className="s-chip-footer">
  <SegmentedControl
    label="Match"
    options={matchOptions}
    value={match}
    onValueChange={(value) => {
      setMatch(value);
      if (value === "one") setTopics((previous) => previous.slice(0, 1));
    }}
  />
  <Button variant="ghost" size="sm" onClick={() => setTopics([])}>
    Clear filters
  </Button>
</div>`;

function ChipGroupDemo() {
  const reduced = useReducedMotion();
  const [topics, setTopics] = React.useState(["Motion"]);
  const [match, setMatch] = React.useState("any");
  const [height, setHeight] = React.useState(0);
  const contentRef = React.useRef<HTMLDivElement>(null);

  const matched = resources.filter((resource) =>
    resource.topics.some((topic) => topics.includes(topic)),
  );
  const visible = matched.slice(0, 3);
  const rest = matched.length - visible.length;

  React.useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      setHeight(entry.borderBoxSize?.[0]?.blockSize ?? content.offsetHeight);
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  const enter = reduced
    ? { opacity: 0 }
    : { opacity: 0, y: 6, filter: "blur(4px)" };
  const exit = reduced ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)" };
  const itemTransition: Transition = reduced
    ? { duration: 0.15 }
    : { type: "spring", stiffness: 380, damping: 34 };

  return (
    <div className="s-chip-demo">
      <ChipGroup
        label="Topics"
        options={topicOptions}
        value={topics}
        onValueChange={setTopics}
        multiple={match === "any"}
        maxVisible={6}
      />
      <motion.div
        className="s-chip-list-frame"
        initial={false}
        animate={{ height }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
      >
        <div ref={contentRef} className="s-chip-list-content">
          <AnimatePresence mode="popLayout" initial={false}>
            {matched.length ? (
              <motion.ul
                key="list"
                className="s-chip-list"
                aria-label="Matching resources"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.15 }}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {visible.map((resource) => (
                    <motion.li
                      key={resource.title}
                      layout="position"
                      className="s-chip-row"
                      initial={enter}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={exit}
                      transition={itemTransition}
                    >
                      <span className="s-chip-row-title">{resource.title}</span>
                      <span className="s-chip-row-meta">
                        {resource.author} · {resource.kind}
                      </span>
                    </motion.li>
                  ))}
                  {rest > 0 ? (
                    <motion.li
                      key="rest"
                      layout="position"
                      className="s-chip-row s-chip-rest"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={exit}
                      transition={itemTransition}
                    >
                      <span>
                        +<span className="s-chip-inline-count">{rest}</span> more
                      </span>
                    </motion.li>
                  ) : null}
                </AnimatePresence>
              </motion.ul>
            ) : (
              <motion.div
                key="empty"
                className="s-chip-empty"
                initial={enter}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={exit}
                transition={itemTransition}
              >
                <p className="s-chip-empty-title">No topic selected</p>
                <p className="s-chip-empty-text">
                  Pick a topic to see matching resources.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      <div className="s-chip-footer">
        <SegmentedControl
          label="Match"
          options={chipMatchOptions}
          value={match}
          onValueChange={(value) => {
            setMatch(value);
            if (value === "one") setTopics((previous) => previous.slice(0, 1));
          }}
        />
        <Button
          className="s-chip-clear"
          variant="ghost"
          size="sm"
          onClick={() => setTopics([])}
          disabled={!topics.length}
        >
          Clear filters
        </Button>
      </div>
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
  {
    value: "focused",
    label: "Focused review",
    description: "One reviewer at a time.",
  },
  {
    value: "open",
    label: "Open review",
    description: "Everyone can comment together.",
  },
  {
    value: "async",
    label: "Async review",
    description: "Reviewers leave notes when they can.",
  },
];

const radioGroupCode = `<div className="s-radio-preview">
  <RadioGroup
    label="Review mode"
    value={mode}
    onValueChange={setMode}
    options={[
      { value: "focused", label: "Focused review", description: "One reviewer at a time." },
      { value: "open", label: "Open review", description: "Everyone can comment together." },
      { value: "async", label: "Async review", description: "Reviewers leave notes when they can." },
    ]}
  />
</div>`;

function RadioGroupDemo() {
  const [mode, setMode] = React.useState("focused");

  return (
    <div className="s-radio-preview">
      <RadioGroup
        label="Review mode"
        value={mode}
        onValueChange={setMode}
        options={radioGroupOptions}
      />
    </div>
  );
}

const radioPlanOptions = [
  { value: "single", label: "One bag", description: "12 oz, whole bean", meta: "$18" },
  { value: "double", label: "Two bags", description: "Two origins each month", meta: "$34" },
  { value: "bulk", label: "Bulk", description: "5 lb for the office", meta: "$72" },
  {
    value: "decaf",
    label: "Decaf",
    description: "Swiss water process",
    meta: "$19",
    disabled: true,
    disabledReason: "Back in stock October 14",
  },
];

const radioDeliveryOptions = [
  {
    value: "standard",
    label: "Standard",
    description: "5 to 7 business days",
    meta: "Free",
    icon: <Package size={18} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    value: "express",
    label: "Express",
    description: "2 business days",
    meta: "$12",
    icon: <Truck size={18} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    value: "overnight",
    label: "Overnight",
    description: "Tomorrow by 10 am",
    meta: "$29",
    icon: <Zap size={18} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    value: "pickup",
    label: "Pickup",
    description: "Roastery on Mission St",
    meta: "Free",
    icon: <Store size={18} strokeWidth={1.75} aria-hidden="true" />,
    disabled: true,
    disabledReason: "Not available for your address",
  },
];

const radioCardsCode = `<div className="s-radio-cards-demo">
  <fieldset className="s-radio-cards-group">
    <legend className="s-radio-cards-legend" id="plan-legend">Plan</legend>
    <RadioCards
      aria-labelledby="plan-legend"
      name="plan"
      options={planOptions}
      value={plan}
      onValueChange={setPlan}
      minColumnWidth={200}
    />
  </fieldset>
  <fieldset className="s-radio-cards-group">
    <legend className="s-radio-cards-legend" id="delivery-legend">Delivery</legend>
    <RadioCards
      aria-labelledby="delivery-legend"
      name="delivery"
      layout="list"
      options={deliveryOptions}
      value={delivery}
      onValueChange={setDelivery}
    />
  </fieldset>
</div>`;

function RadioCardsDemo() {
  const [plan, setPlan] = React.useState("double");
  const [delivery, setDelivery] = React.useState("standard");

  return (
    <div className="s-radio-cards-demo">
      <fieldset className="s-radio-cards-group">
        <legend className="s-radio-cards-legend" id="s-plan-legend">
          Plan
        </legend>
        <RadioCards
          aria-labelledby="s-plan-legend"
          name="plan"
          options={radioPlanOptions}
          value={plan}
          onValueChange={setPlan}
          minColumnWidth={200}
        />
      </fieldset>
      <fieldset className="s-radio-cards-group">
        <legend className="s-radio-cards-legend" id="s-delivery-legend">
          Delivery
        </legend>
        <RadioCards
          aria-labelledby="s-delivery-legend"
          name="delivery"
          layout="list"
          options={radioDeliveryOptions}
          value={delivery}
          onValueChange={setDelivery}
        />
      </fieldset>
    </div>
  );
}

const segmentedOptions = [
  { value: "Review", label: "Review" },
  { value: "Activity", label: "Activity" },
  { value: "Files", label: "Files" },
];

const segmentedControlCode = `<SegmentedControl
  label="Project view"
  value={view}
  onValueChange={setView}
  options={[
    { value: "Review", label: "Review" },
    { value: "Activity", label: "Activity" },
    { value: "Files", label: "Files" },
  ]}
/>`;

function SegmentedControlDemo() {
  const [view, setView] = React.useState("Review");

  return (
    <div className="s-segmented-preview">
      <SegmentedControl
        label="Project view"
        value={view}
        onValueChange={setView}
        options={segmentedOptions}
      />
    </div>
  );
}

const ratingCode = `<div className="s-rating-demo">
  <div className="s-rating-card">
    <div className="s-rating-from">
      <span className="s-rating-avatar">
        <img src="/media/people/emma-collins.svg" alt="" width={40} height={40} />
      </span>
      <span><strong>Emma Collins</strong> handed off the checkout specs</span>
    </div>
    <Rating label="How was the handoff?" value={score} onChange={rate} />
    <motion.div className="s-rating-follow" animate={{ height }}>
      <div className="s-rating-body">
        <AnimatePresence mode="wait" initial={false}>
          {view === "thanks" && (
            <motion.div className="s-rating-line" key="thanks">
              <p>Thanks, Emma will see your rating</p>
              <Button variant="ghost" size="sm" onClick={() => setNoteMode("note")}>
                Add a note
              </Button>
            </motion.div>
          )}
          {view === "note" && (
            <motion.form className="s-rating-note" key="note" onSubmit={submit}>
              <Textarea label="What would have made it smoother?" rows={3} />
              <div className="s-rating-actions">
                <Button variant="ghost" size="sm">Not now</Button>
                <Button size="sm" type="submit">Send note</Button>
              </div>
            </motion.form>
          )}
          {view === "sent" && (
            <motion.div className="s-rating-line" key="sent">
              <p role="status"><strong>Note sent to Emma</strong></p>
              <Button variant="ghost" size="sm">Edit note</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  </div>
</div>`;

type RatingView = "thanks" | "note" | "sent" | null;

function RatingDemo() {
  const reduced = useReducedMotion();
  const [score, setScore] = React.useState(0);
  const [noteMode, setNoteMode] = React.useState<"auto" | "skipped" | "note" | "edit" | "sent">("auto");
  const [note, setNote] = React.useState("");
  const [tone, setTone] = React.useState<"low" | "high" | null>(null);
  const [height, setHeight] = React.useState(0);
  const bodyRef = React.useRef<HTMLDivElement>(null);

  const view: RatingView =
    tone === null
      ? null
      : noteMode === "sent" || noteMode === "note"
        ? noteMode
        : noteMode === "skipped"
          ? "thanks"
          : tone === "low" || note.trim()
            ? "note"
            : "thanks";

  React.useLayoutEffect(() => {
    const body = bodyRef.current;
    if (!body || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      setHeight(entry.borderBoxSize?.[0]?.blockSize ?? body.offsetHeight);
    });
    observer.observe(body);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (view !== "note") return;
    const field = bodyRef.current?.querySelector("textarea");
    field?.focus();
  }, [view]);

  const rate = (next: number) => {
    setScore(next);
    if (next === 0) {
      setNoteMode("auto");
      setNote("");
      setTone(null);
      return;
    }
    window.setTimeout(() => setTone(next <= 3 ? "low" : "high"), 240);
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (note.trim()) setNoteMode("sent");
  };

  return (
    <div className="s-rating-demo">
      <div className="s-rating-card">
        <div className="s-rating-from">
          <span aria-hidden="true" className="s-rating-avatar">
            <img
              src="/media/people/emma-collins.svg"
              alt=""
              width={40}
              height={40}
            />
          </span>
          <span>
            <strong>Emma Collins</strong> handed off the checkout specs
          </span>
        </div>
        <Rating label="How was the handoff?" value={score} onChange={rate} />
        <motion.div
          className="s-rating-follow"
          initial={false}
          animate={{ height }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div ref={bodyRef} className="s-rating-body">
            <AnimatePresence mode="wait" initial={false}>
              {view === "thanks" && (
                <motion.div
                  key="thanks"
                  className="s-rating-view"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.18 }}
                >
                  <div className="s-rating-line">
                    <p>Thanks, Emma will see your rating</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setNoteMode("note")}
                    >
                      Add a note
                    </Button>
                  </div>
                </motion.div>
              )}
              {view === "note" && (
                <motion.form
                  key="note"
                  className="s-rating-view s-rating-note"
                  onSubmit={submit}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.18 }}
                >
                  <Textarea
                    label={
                      noteMode === "auto"
                        ? "What would have made it smoother?"
                        : "Anything Emma should know?"
                    }
                    placeholder="A sentence is plenty."
                    rows={3}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                  />
                  <div className="s-rating-actions">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setNoteMode("skipped")}
                    >
                      Not now
                    </Button>
                    <Button type="submit" size="sm" disabled={!note.trim()}>
                      Send note
                    </Button>
                  </div>
                </motion.form>
              )}
              {view === "sent" && (
                <motion.div
                  key="sent"
                  className="s-rating-view"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.18 }}
                >
                  <div className="s-rating-line">
                    <p role="status">
                      <strong>Note sent to Emma</strong>
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setNoteMode("edit")}
                    >
                      Edit note
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const toggleGroupCode = `<div className="s-toggle-demo">
  <ToggleGroup
    type="multiple"
    label="Text style"
    value={fontStyles}
    onValueChange={setFontStyles}
  >
    <ToggleGroupItem value="bold" label="Bold"><Bold /></ToggleGroupItem>
    <ToggleGroupItem value="italic" label="Italic"><Italic /></ToggleGroupItem>
    <ToggleGroupItem value="underline" label="Underline"><Underline /></ToggleGroupItem>
  </ToggleGroup>
  <div className="s-toggle-page">
    <p
      className="s-toggle-text"
      data-bold={fontStyles.includes("bold") || undefined}
      data-italic={fontStyles.includes("italic") || undefined}
      data-underline={fontStyles.includes("underline") || undefined}
      style={{ textAlign: alignment }}
    >
      Spring release notes are ready for review.
    </p>
  </div>
</div>`;

function ToggleGroupDemo() {
  const [fontStyles, setFontStyles] = React.useState(["underline"]);
  const [alignment, setAlignment] = React.useState<string[]>([]);

  const align = alignment[0] as "left" | "center" | "right" | "justify" | undefined;

  return (
    <div className="s-toggle-demo">
      <div className="s-toggle-toolbar">
        <ToggleGroup
          type="multiple"
          label="Text style"
          value={fontStyles}
          onValueChange={setFontStyles}
        >
          <ToggleGroupItem value="bold" label="Bold">
            <Bold />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" label="Italic">
            <Italic />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" label="Underline">
            <Underline />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup
          type="multiple"
          label="Alignment"
          value={alignment}
          onValueChange={setAlignment}
        >
          <ToggleGroupItem value="left" label="Align left">
            <AlignLeft />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" label="Align center">
            <AlignCenter />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" label="Align right">
            <AlignRight />
          </ToggleGroupItem>
          <ToggleGroupItem value="justify" label="Justify">
            <AlignJustify />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className="s-toggle-page">
        <p
          className="s-toggle-text"
          data-bold={fontStyles.includes("bold") || undefined}
          data-italic={fontStyles.includes("italic") || undefined}
          data-underline={fontStyles.includes("underline") || undefined}
          style={{ textAlign: align }}
        >
          Spring release notes are ready for review.
        </p>
      </div>
    </div>
  );
}

const billingPlans = [
  { name: "Solo", detail: "One person, every device", monthly: 10, yearly: 8 },
  { name: "Team", detail: "Shared spaces for up to 20", monthly: 20, yearly: 16 },
  { name: "Company", detail: "SSO, audit log, and admin roles", monthly: 40, yearly: 32 },
];

const billingOptions = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly", badge: "Save 20%", activeBadge: "Saving 20%" },
];

const billingToggleCode = `<div className="s-billing-card">
  <div className="s-billing-head">
    <h3 className="s-billing-title">Plans</h3>
    <BillingToggle
      value={period}
      onValueChange={setPeriod}
      options={[
        { value: "monthly", label: "Monthly" },
        { value: "yearly", label: "Yearly", badge: "Save 20%", activeBadge: "Saving 20%" },
      ]}
    />
  </div>
  <ul className="s-billing-plans">
    {plans.map((plan) => (
      <li className="s-billing-plan" key={plan.name}>
        <div className="s-billing-copy">
          <span className="s-billing-name">{plan.name}</span>
          <span className="s-billing-detail">{plan.detail}</span>
        </div>
        <div className="s-billing-price-cell">
          <BillingPrice
            className="s-billing-price"
            amount={yearly ? plan.yearly : plan.monthly}
            was={yearly ? plan.monthly : undefined}
            period="/ mo"
          />
          <span className="s-billing-note">{yearly ? billedYearly : "Billed monthly"}</span>
        </div>
      </li>
    ))}
  </ul>
</div>`;

function BillingToggleDemo() {
  const reduced = useReducedMotion();
  const [period, setPeriod] = React.useState("yearly");
  const yearly = period === "yearly";

  return (
    <div className="s-billing-card">
      <div className="s-billing-head">
        <h3 className="s-billing-title">Plans</h3>
        <BillingToggle
          value={period}
          onValueChange={setPeriod}
          options={billingOptions}
        />
      </div>
      <ul className="s-billing-plans">
        {billingPlans.map((plan) => (
          <li className="s-billing-plan" key={plan.name}>
            <div className="s-billing-copy">
              <span className="s-billing-name">{plan.name}</span>
              <span className="s-billing-detail">{plan.detail}</span>
            </div>
            <div className="s-billing-price-cell">
              <BillingPrice
                className="s-billing-price"
                amount={yearly ? plan.yearly : plan.monthly}
                was={yearly ? plan.monthly : undefined}
                period="/ mo"
              />
              <span className="s-billing-note">
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={yearly ? "yearly" : "monthly"}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: reduced ? 0 : 0.16 }}
                  >
                    {yearly
                      ? `$${plan.yearly * 12} billed yearly`
                      : "Billed monthly"}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          </li>
        ))}
      </ul>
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
      title: "问题属性与活动记录",
      code: morphSelectCode,
      node: <MorphSelectDemo />,
    },
  ],

  "chip-group": [
    {
      title: "按主题筛选资源",
      code: chipGroupCode,
      node: <ChipGroupDemo />,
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
      title: "评审模式",
      code: radioGroupCode,
      node: <RadioGroupDemo />,
    },
  ],

  "radio-cards": [
    {
      title: "方案与配送方式",
      code: radioCardsCode,
      node: <RadioCardsDemo />,
    },
  ],

  "segmented-control": [
    {
      title: "项目视图",
      code: segmentedControlCode,
      node: <SegmentedControlDemo />,
    },
  ],

  rating: [
    {
      title: "交接评分与备注",
      code: ratingCode,
      node: <RatingDemo />,
    },
  ],

  "toggle-group": [
    {
      title: "文本样式与对齐",
      code: toggleGroupCode,
      node: <ToggleGroupDemo />,
    },
  ],

  "billing-toggle": [
    {
      title: "按月与按年订阅",
      code: billingToggleCode,
      node: <BillingToggleDemo />,
    },
  ],
};