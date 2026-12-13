"use client";

import * as React from "react";
import { Input } from "@/components/uiora/input/input";
import { FormField } from "@/components/uiora/form-field/form-field";
import { Select } from "@/components/uiora/select/select";
import { Textarea } from "@/components/uiora/textarea/textarea";
import { PasswordField } from "@/components/uiora/password-field/password-field";
import { PasswordStrength } from "@/components/uiora/password-strength/password-strength";
import { SearchField } from "@/components/uiora/search-field/search-field";
import { ExpandingSearch } from "@/components/uiora/expanding-search/expanding-search";
import { InlineEdit } from "@/components/uiora/inline-edit/inline-edit";
import { NumberField } from "@/components/uiora/number-field/number-field";
import { MoneyInput } from "@/components/uiora/money-input/money-input";
import { PhoneInput } from "@/components/uiora/phone-input/phone-input";
import { ScrubInput } from "@/components/uiora/scrub-input/scrub-input";
import { TagInput } from "@/components/uiora/tag-input/tag-input";
import { MentionInput } from "@/components/uiora/mention-input/mention-input";
import type {
  MentionInputHandle,
  MentionValue,
} from "@/components/uiora/mention-input/mention-input";
import {
  ShortcutList,
  ShortcutRecorder,
} from "@/components/uiora/shortcut-recorder/shortcut-recorder";
import { Button } from "@/components/uiora/button/button";
import { Switch } from "@/components/uiora/switch/switch";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";
import {
  ArrowUp,
  AtSign,
  Blend,
  Hash,
  RotateCcw,
  RotateCw,
  SquareRoundCorner,
} from "lucide-react";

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

const formFieldCode = `<form className="s-form-field-demo" noValidate onSubmit={submit}>
  <FormField label="姓名" required error={shown("name")}>
    <input
      ref={nameRef}
      type="text"
      value={values.name}
      onChange={(event) => setField("name", event.target.value)}
      onBlur={() => touch("name")}
    />
  </FormField>
  <FormField
    label="工作邮箱"
    required
    hint="我们会向此发送确认链接。"
    error={shown("email")}
  >
    <input
      ref={emailRef}
      type="email"
      value={values.email}
      onChange={(event) => setField("email", event.target.value)}
      onBlur={() => touch("email")}
    />
  </FormField>
  <FormField
    className="s-form-field-full"
    label="用户名"
    required
    hint="小写字母、数字与下划线"
    error={shown("username")}
    success={usernameOk ? "用户名可用" : undefined}
  >
    <input
      ref={usernameRef}
      type="text"
      value={values.username}
      onChange={(event) => setField("username", event.target.value)}
      onBlur={() => touch("username")}
    />
  </FormField>
  <FormField
    className="s-form-field-full"
    label="角色"
    required
    error={shown("role")}
  >
    <Select
      ref={roleRef}
      label=""
      placeholder="选择角色"
      options={formFieldRoles}
      value={values.role}
      onValueChange={(next) => setField("role", next)}
    />
  </FormField>
  <FormField
    className="s-form-field-full"
    label="简短简介"
    optional
    maxLength={200}
  >
    <textarea
      value={bio}
      placeholder="产品设计师，喜欢排版与安静的界面。"
      onChange={(event) => setBio(event.target.value)}
    />
  </FormField>
  <div className="s-form-field-full s-form-field-actions">
    <p className="s-form-field-status" role="status">{status}</p>
    <Button
      type="button"
      variant="secondary"
      onClick={reset}
      disabled={submitting}
    >
      重置
    </Button>
    <Button type="submit" loading={submitting}>
      {created ? "已创建" : "创建账户"}
    </Button>
  </div>
</form>`;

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

const inlineEditCode = `<section className="s-inline-panel" aria-label="Project settings">
  <div className="s-inline-field">
    <span className="s-inline-label" aria-hidden="true">Project name</span>
    <InlineEdit
      as="h3"
      label="Project name"
      value={name}
      validate={(next) => (next.trim() ? null : "Project name is required")}
      onSave={saveName}
    />
  </div>
  <div className="s-inline-field">
    <span className="s-inline-label" aria-hidden="true">Description</span>
    <InlineEdit
      as="p"
      variant="body"
      multiline
      label="Description"
      value={description}
      onSave={saveDescription}
    />
  </div>
  <footer className="s-inline-footer">
    <Switch label="Fail the next save" checked={failNext} onCheckedChange={setFailNext} />
    <p className="s-inline-activity">
      <span className="s-inline-rise">
        <span className="s-inline-rise-line">{activity}</span>
      </span>
    </p>
  </footer>
</section>`;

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

const formFieldRoles = [
  { value: "product", label: "产品经理" },
  { value: "design", label: "设计师" },
  { value: "engineering", label: "工程师" },
  { value: "ops", label: "运营" },
];

const formFieldInitial = { name: "陈可", email: "", username: "chen_ke", role: "" };
type FormFieldValues = typeof formFieldInitial;
type FormFieldKey = keyof FormFieldValues;

function validateFormField(values: FormFieldValues) {
  const errors: Partial<Record<FormFieldKey, string>> = {};

  if (!values.name.trim()) errors.name = "请输入姓名";

  if (!values.email.trim()) errors.email = "请输入工作邮箱";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "请输入完整的邮箱地址";
  }

  if (!values.username.trim()) errors.username = "请输入用户名";
  else if (!/^[a-z0-9_]{3,20}$/.test(values.username)) {
    errors.username = "只能使用小写字母、数字与下划线，3–20 位";
  }

  if (!values.role) errors.role = "请选择角色";

  return errors;
}

function FormFieldDemo() {
  const [values, setValues] = React.useState(formFieldInitial);
  const [bio, setBio] = React.useState("");
  const [touched, setTouched] = React.useState<Partial<Record<FormFieldKey, boolean>>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [created, setCreated] = React.useState(false);
  const nameRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const usernameRef = React.useRef<HTMLInputElement>(null);
  const roleRef = React.useRef<HTMLButtonElement>(null);
  const timer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const errors = validateFormField(values);
  // 只在失焦或提交后报错，避免用户刚开始输入就看到红色提示。
  const shown = (field: FormFieldKey) => (submitted || touched[field] ? errors[field] : undefined);
  const usernameOk = !errors.username && Boolean(values.username);
  const status = created ? `账户已创建，确认链接已发送至 ${values.email}。` : "";

  function setField<Field extends FormFieldKey>(field: Field, value: FormFieldValues[Field]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setCreated(false);
  }

  function touch(field: FormFieldKey) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function reset() {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setValues(formFieldInitial);
    setBio("");
    setTouched({});
    setSubmitted(false);
    setSubmitting(false);
    setCreated(false);
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const next = validateFormField(values);
    const refs = { name: nameRef, email: emailRef, username: usernameRef, role: roleRef };
    const first = (["name", "email", "username", "role"] as const).find((field) => next[field]);
    if (first) {
      refs[first].current?.focus();
      return;
    }

    if (timer.current !== null) window.clearTimeout(timer.current);
    setSubmitting(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setSubmitting(false);
      setCreated(true);
      setSubmitted(false);
      setTouched({});
    }, 900);
  }

  return (
    <form className="s-form-field-demo" noValidate onSubmit={submit}>
      <FormField label="姓名" required error={shown("name")}>
        <input
          ref={nameRef}
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(event) => setField("name", event.target.value)}
          onBlur={() => touch("name")}
        />
      </FormField>
      <FormField
        label="工作邮箱"
        required
        hint="我们会向此发送确认链接。"
        error={shown("email")}
      >
        <input
          ref={emailRef}
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) => setField("email", event.target.value)}
          onBlur={() => touch("email")}
        />
      </FormField>
      <FormField
        className="s-form-field-full"
        label="用户名"
        required
        hint="小写字母、数字与下划线"
        error={shown("username")}
        success={usernameOk ? "用户名可用" : undefined}
      >
        <input
          ref={usernameRef}
          type="text"
          autoComplete="username"
          value={values.username}
          onChange={(event) => setField("username", event.target.value)}
          onBlur={() => touch("username")}
        />
      </FormField>
      <FormField className="s-form-field-full" label="角色" required error={shown("role")}>
        <Select
          ref={roleRef}
          label=""
          placeholder="选择角色"
          options={formFieldRoles}
          value={values.role}
          onValueChange={(next) => setField("role", next)}
        />
      </FormField>
      <FormField
        className="s-form-field-full"
        label="简短简介"
        optional
        maxLength={200}
      >
        <textarea
          value={bio}
          placeholder="产品设计师，喜欢排版与安静的界面。"
          onChange={(event) => setBio(event.target.value)}
        />
      </FormField>
      <div className="s-form-field-full s-form-field-actions">
        <p className="s-form-field-status" role="status">
          {status}
        </p>
        <Button type="button" variant="secondary" onClick={reset} disabled={submitting}>
          重置
        </Button>
        <Button type="submit" loading={submitting}>
          {created ? "已创建" : "创建账户"}
        </Button>
      </div>
    </form>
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

const inlineActivity = "Last edited by Emma Collins on Mon 15 Sep";

function InlineEditDemo() {
  const [name, setName] = React.useState("Atlas web app");
  const [description, setDescription] = React.useState(
    "Offline-first field notes for the Atlas survey team. Drafts sync the moment a connection returns.",
  );
  const [failNext, setFailNext] = React.useState(false);
  const [activity, setActivity] = React.useState(inlineActivity);

  async function save(next: string, apply: (value: string) => void) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (failNext) {
      setFailNext(false);
      throw new Error("Could not save");
    }
    apply(next);
    setActivity("Last edited by Emma Collins just now");
  }

  return (
    <section className="s-inline-panel" aria-label="Project settings">
      <div className="s-inline-field">
        <span className="s-inline-label" aria-hidden="true">
          Project name
        </span>
        <InlineEdit
          as="h3"
          label="Project name"
          value={name}
          validate={(next) => (next.trim() ? null : "Project name is required")}
          onSave={(next) => save(next, setName)}
        />
      </div>
      <div className="s-inline-field">
        <span className="s-inline-label" aria-hidden="true">
          Description
        </span>
        <InlineEdit
          as="p"
          variant="body"
          multiline
          label="Description"
          value={description}
          onSave={(next) => save(next, setDescription)}
        />
      </div>
      <footer className="s-inline-footer">
        <Switch label="Fail the next save" checked={failNext} onCheckedChange={setFailNext} />
        <p className="s-inline-activity">
          <span className="s-inline-rise">
            <span className="s-inline-rise-line">{activity}</span>
          </span>
        </p>
      </footer>
    </section>
  );
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function planTotal(seats: number) {
  const total = seats * 12.5;
  return `$${Number.isInteger(total) ? total : total.toFixed(2)}`;
}

const numberFieldCode = `<div className="s-number-preview">
  <div className="s-number-surface">
    <div className="s-number-number-field-demo">
      <NumberField
        label="Seats"
        value={seats}
        onValueChange={setSeats}
        min={1}
        max={10}
        suffix={seats === 1 ? " seat" : " seats"}
        scrub
        description={\`\${planTotal(seats)} per month, billed monthly\`}
      />
      <NumberField
        label="Guest passes"
        size="sm"
        value={guests}
        onValueChange={setGuests}
        min={0}
        max={3}
        description="$4 each, up to 3 per workspace"
      />
    </div>
    <div className="s-number-status" role="status">{status}</div>
  </div>
</div>`;

function NumberFieldDemo() {
  const [seats, setSeats] = React.useState(8);
  const [guests, setGuests] = React.useState(1);
  const [status, setStatus] = React.useState("");

  return (
    <div className="s-number-preview">
      <div className="s-number-surface">
        <div className="s-number-number-field-demo">
          <NumberField
            label="Seats"
            value={seats}
            onValueChange={(next) => {
              setSeats(next);
              setStatus(`${next} ${next === 1 ? "seat" : "seats"} · ${planTotal(next)} per month`);
            }}
            min={1}
            max={10}
            suffix={seats === 1 ? " seat" : " seats"}
            scrub
            description={`${planTotal(seats)} per month, billed monthly`}
          />
          <NumberField
            label="Guest passes"
            size="sm"
            value={guests}
            onValueChange={setGuests}
            min={0}
            max={3}
            description="$4 each, up to 3 per workspace"
          />
        </div>
        <div className="s-number-status" role="status">
          {status}
        </div>
      </div>
    </div>
  );
}

const moneyInputCode = `<div className="s-money-demo">
  <form className="s-money-card" onSubmit={submit}>
    <header className="s-money-header">
      <img
        className="s-money-avatar"
        src="/media/people/jasmine-brooks.svg"
        alt=""
        width={40}
        height={40}
      />
      <div className="s-money-who">
        <h3 className="s-money-title">Pay Jasmine Brooks</h3>
        <p className="s-money-meta">Studio lunch, Thursday</p>
      </div>
    </header>
    <MoneyInput
      label="Amount"
      value={cents}
      onValueChange={setCents}
      currencies={["USD"]}
      min={100}
      max={248000}
      quickAdd={[10, 50, 100]}
      description="Arrow keys step by 1, Shift by 10"
    />
    <footer className="s-money-footer">
      <p className="s-money-balance">
        Balance <span className="s-money-figure">$2,480.00</span>
      </p>
      <Button type="submit">Pay {usd.format((cents ?? 0) / 100)}</Button>
    </footer>
    {sent && (
      <div className="s-money-sent">
        <span className="s-money-sent-inner">Payment sent to Jasmine Brooks</span>
      </div>
    )}
  </form>
</div>`;

function MoneyInputDemo() {
  const [cents, setCents] = React.useState<number | null>(6000);
  const [sent, setSent] = React.useState(false);

  return (
    <div className="s-money-demo">
      <form
        className="s-money-card"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <header className="s-money-header">
          <img
            className="s-money-avatar"
            src="/media/people/jasmine-brooks.svg"
            alt=""
            width={40}
            height={40}
          />
          <div className="s-money-who">
            <h3 className="s-money-title">Pay Jasmine Brooks</h3>
            <p className="s-money-meta">Studio lunch, Thursday</p>
          </div>
        </header>
        <MoneyInput
          label="Amount"
          value={cents}
          onValueChange={(next) => {
            setCents(next);
            setSent(false);
          }}
          currencies={["USD"]}
          min={100}
          max={248000}
          quickAdd={[10, 50, 100]}
          description="Arrow keys step by 1, Shift by 10"
        />
        <footer className="s-money-footer">
          <p className="s-money-balance">
            Balance <span className="s-money-figure">$2,480.00</span>
          </p>
          <Button type="submit">Pay {usd.format((cents ?? 0) / 100)}</Button>
        </footer>
        {sent && (
          <div className="s-money-sent">
            <span className="s-money-sent-inner">Payment sent to Jasmine Brooks</span>
          </div>
        )}
      </form>
    </div>
  );
}

const phoneInputCode = `<div className="s-phone-demo">
  <form className="s-phone-form" onSubmit={submit}>
    <PhoneInput
      label="Mobile number"
      value={phone}
      onValueChange={(value, details) => {
        setPhone(value);
        setValid(details.valid);
      }}
      defaultCountry="US"
      description="Type + to search by calling code"
    />
    <div className="s-phone-foot">
      <Button type="submit" className="s-phone-submit" disabled={!valid}>
        Send code
      </Button>
    </div>
    {sent && (
      <div className="s-phone-sent">
        <span className="s-phone-sent-inner">Code sent to {phone}</span>
      </div>
    )}
  </form>
</div>`;

function PhoneInputDemo() {
  const [phone, setPhone] = React.useState("");
  const [valid, setValid] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  return (
    <div className="s-phone-demo">
      <form
        className="s-phone-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <PhoneInput
          label="Mobile number"
          value={phone}
          onValueChange={(value, details) => {
            setPhone(value);
            setValid(details.valid);
            setSent(false);
          }}
          defaultCountry="US"
          description="Type + to search by calling code"
        />
        <div className="s-phone-foot">
          <Button type="submit" className="s-phone-submit" disabled={!valid}>
            Send code
          </Button>
        </div>
        {sent && (
          <div className="s-phone-sent">
            <span className="s-phone-sent-inner">Code sent to {phone}</span>
          </div>
        )}
      </form>
    </div>
  );
}

const scrubInputCode = `<div className="s-scrub-demo">
  <div className="s-scrub-layout">
    <div className="s-scrub-stage">
      <div className="s-scrub-origin">
        <div
          className="s-scrub-frame"
          role="img"
          aria-label={\`Wavy terracotta walls rising toward a blue sky. \${width} by \${height} px, rotated \${rotation} degrees\`}
          style={{
            width,
            height,
            borderRadius: cornerUnit === "%" ? \`\${corner}%\` : \`\${corner}px\`,
            opacity: opacity / 100,
            transform: \`translate3d(\${x}px, \${y}px, 0) rotate(\${rotation}deg)\`,
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <img className="s-scrub-art" src="/media/photos/terracotta-waves.jpg" alt="" draggable={false} />
        </div>
      </div>
      <div className="s-scrub-readout">{width} × {height}</div>
    </div>
    <fieldset className="s-scrub-panel" aria-label="Frame properties">
      <div className="s-scrub-row">
        <ScrubInput label="X" aria-label="X" value={x} onValueChange={setX} min={-240} max={240} unit="px" resetValue={0} />
        <ScrubInput label="Y" aria-label="Y" value={y} onValueChange={setY} min={-160} max={160} unit="px" resetValue={0} />
      </div>
      <div className="s-scrub-row">
        <ScrubInput label="W" aria-label="Width" value={width} onValueChange={setWidth} min={24} max={260} unit="px" resetValue={176} />
        <ScrubInput label="H" aria-label="Height" value={height} onValueChange={setHeight} min={24} max={220} unit="px" resetValue={132} />
      </div>
      <div className="s-scrub-row">
        <ScrubInput
          label={<RotateCw size={16} strokeWidth={1.75} aria-hidden="true" />}
          aria-label="Rotation"
          value={rotation}
          onValueChange={setRotation}
          min={0}
          max={360}
          unit="°"
          wrap
          resetValue={0}
        />
        <ScrubInput
          label={<SquareRoundCorner size={16} strokeWidth={1.75} aria-hidden="true" />}
          aria-label="Corner radius"
          value={corner}
          onValueChange={setCorner}
          min={0}
          max={120}
          unit={cornerUnit}
          units={["px", "%"]}
          onUnitChange={setCornerUnit}
          resetValue={18}
        />
      </div>
      <ScrubInput
        label={<Blend size={16} strokeWidth={1.75} aria-hidden="true" />}
        aria-label="Opacity"
        value={opacity}
        onValueChange={setOpacity}
        min={0}
        max={100}
        unit="%"
        resetValue={100}
      />
      <footer className="s-scrub-footer">
        <p className="s-scrub-hint" role="status">
          Drag a label to scrub, or type math like 120/2. Shift moves in tens, Alt in tenths.
        </p>
        <Button variant="secondary" size="sm" onClick={reset} disabled={isDefault}>
          <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
          Reset frame
        </Button>
      </footer>
    </fieldset>
  </div>
</div>`;

function ScrubInputDemo() {
  const [x, setX] = React.useState(0);
  const [y, setY] = React.useState(0);
  const [width, setWidth] = React.useState(176);
  const [height, setHeight] = React.useState(132);
  const [rotation, setRotation] = React.useState(0);
  const [corner, setCorner] = React.useState(18);
  const [cornerUnit, setCornerUnit] = React.useState("px");
  const [opacity, setOpacity] = React.useState(100);
  const drag = React.useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null);

  const isDefault =
    x === 0 &&
    y === 0 &&
    width === 176 &&
    height === 132 &&
    rotation === 0 &&
    corner === 18 &&
    cornerUnit === "px" &&
    opacity === 100;

  function reset() {
    setX(0);
    setY(0);
    setWidth(176);
    setHeight(132);
    setRotation(0);
    setCorner(18);
    setCornerUnit("px");
    setOpacity(100);
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointerX: event.clientX, pointerY: event.clientY, x, y };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start) return;
    setX(Math.max(-240, Math.min(240, start.x + event.clientX - start.pointerX)));
    setY(Math.max(-160, Math.min(160, start.y + event.clientY - start.pointerY)));
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div className="s-scrub-demo">
      <div className="s-scrub-layout">
        <div className="s-scrub-stage">
          <div className="s-scrub-origin">
            <div
              className="s-scrub-frame"
              role="img"
              aria-label={`Wavy terracotta walls rising toward a blue sky. ${width} by ${height} px, rotated ${rotation} degrees`}
              style={{
                width,
                height,
                borderRadius: cornerUnit === "%" ? `${corner}%` : `${corner}px`,
                opacity: opacity / 100,
                transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg)`,
              }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
            >
              <img
                className="s-scrub-art"
                src="/media/photos/terracotta-waves.jpg"
                alt=""
                draggable={false}
              />
            </div>
          </div>
          <div className="s-scrub-readout">
            {width} × {height}
          </div>
        </div>
        <fieldset className="s-scrub-panel" aria-label="Frame properties">
          <div className="s-scrub-row">
            <ScrubInput
              label="X"
              aria-label="X"
              value={x}
              onValueChange={setX}
              min={-240}
              max={240}
              unit="px"
              resetValue={0}
            />
            <ScrubInput
              label="Y"
              aria-label="Y"
              value={y}
              onValueChange={setY}
              min={-160}
              max={160}
              unit="px"
              resetValue={0}
            />
          </div>
          <div className="s-scrub-row">
            <ScrubInput
              label="W"
              aria-label="Width"
              value={width}
              onValueChange={setWidth}
              min={24}
              max={260}
              unit="px"
              resetValue={176}
            />
            <ScrubInput
              label="H"
              aria-label="Height"
              value={height}
              onValueChange={setHeight}
              min={24}
              max={220}
              unit="px"
              resetValue={132}
            />
          </div>
          <div className="s-scrub-row">
            <ScrubInput
              label={<RotateCw size={16} strokeWidth={1.75} aria-hidden="true" />}
              aria-label="Rotation"
              value={rotation}
              onValueChange={setRotation}
              min={0}
              max={360}
              unit="°"
              wrap
              resetValue={0}
            />
            <ScrubInput
              label={<SquareRoundCorner size={16} strokeWidth={1.75} aria-hidden="true" />}
              aria-label="Corner radius"
              value={corner}
              onValueChange={setCorner}
              min={0}
              max={120}
              unit={cornerUnit}
              units={["px", "%"]}
              onUnitChange={setCornerUnit}
              resetValue={18}
            />
          </div>
          <ScrubInput
            label={<Blend size={16} strokeWidth={1.75} aria-hidden="true" />}
            aria-label="Opacity"
            value={opacity}
            onValueChange={setOpacity}
            min={0}
            max={100}
            unit="%"
            resetValue={100}
          />
          <footer className="s-scrub-footer">
            <p className="s-scrub-hint" role="status">
              Drag a label to scrub, or type math like 120/2. Shift moves in tens, Alt in tenths.
            </p>
            <Button variant="secondary" size="sm" onClick={reset} disabled={isDefault}>
              <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
              Reset frame
            </Button>
          </footer>
        </fieldset>
      </div>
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
  { id: "emma", name: "Emma Collins", role: "Design" },
  { id: "jasmine", name: "Jasmine Brooks", role: "Studio" },
  { id: "marcus", name: "Marcus Lee", role: "Engineering" },
];

const mentionChannels = [
  { id: "design", name: "design", members: 18 },
  { id: "studio", name: "studio", members: 6 },
];

const mentionInputCode = `<div className="s-mention-demo">
  <div className="s-mention-composer">
    <MentionInput
      ref={composer}
      value={value}
      onChange={setValue}
      onSubmit={post}
      submitOnEnter
      people={people}
      channels={channels}
      placeholder="Share an update, @ to mention"
      aria-label="Write an update"
    />
    <div className="s-mention-bar">
      <button
        type="button"
        className="s-mention-tool"
        aria-label="Mention someone"
        onClick={() => composer.current?.openSuggestions("person")}
      >
        <AtSign size={18} strokeWidth={1.75} />
      </button>
      <button
        type="button"
        className="s-mention-tool"
        aria-label="Add a channel"
        onClick={() => composer.current?.openSuggestions("channel")}
      >
        <Hash size={18} strokeWidth={1.75} />
      </button>
      <p className="s-mention-notify" aria-live="polite">
        <span className="s-mention-notify-text">Enter to post</span>
      </p>
      <button
        type="button"
        className="s-mention-send"
        data-ready={ready || undefined}
        disabled={!ready}
        onClick={post}
      >
        <span>Post</span>
        <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  </div>
  <p className="s-mention-status" role="status">
    <span className="s-mention-status-text">{status}</span>
  </p>
</div>`;

function MentionInputDemo() {
  const composer = React.useRef<MentionInputHandle>(null);
  const [value, setValue] = React.useState<MentionValue>({
    text: "",
    mentions: [],
  });
  const [status, setStatus] = React.useState("");
  const ready = value.text.trim().length > 0;

  const post = React.useCallback(() => {
    if (!value.text.trim()) return;
    setStatus("Update posted");
    composer.current?.clear();
  }, [value.text]);

  return (
    <div className="s-mention-demo">
      <div className="s-mention-composer">
        <MentionInput
          ref={composer}
          value={value}
          onChange={setValue}
          onSubmit={post}
          submitOnEnter
          people={mentionPeople}
          channels={mentionChannels}
          placeholder="Share an update, @ to mention"
          aria-label="Write an update"
        />
        <div className="s-mention-bar">
          <button
            type="button"
            className="s-mention-tool"
            aria-label="Mention someone"
            onClick={() => composer.current?.openSuggestions("person")}
          >
            <AtSign size={18} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className="s-mention-tool"
            aria-label="Add a channel"
            onClick={() => composer.current?.openSuggestions("channel")}
          >
            <Hash size={18} strokeWidth={1.75} />
          </button>
          <p className="s-mention-notify" aria-live="polite">
            <span className="s-mention-notify-text">Enter to post</span>
          </p>
          <button
            type="button"
            className="s-mention-send"
            data-ready={ready || undefined}
            disabled={!ready}
            onClick={post}
          >
            <span>Post</span>
            <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="s-mention-status" role="status">
        <span className="s-mention-status-text">{status}</span>
      </p>
    </div>
  );
}

const shortcutGroups = [
  {
    label: "Workspace",
    items: [
      { label: "Open command menu", shortcut: "mod+k" },
      { label: "Create issue", shortcut: "alt+n" },
      { label: "Toggle sidebar", shortcut: "mod+." },
    ],
  },
  {
    label: "Navigation",
    items: [
      { label: "Go to inbox", shortcut: "alt+1" },
      { label: "Go to projects", shortcut: "alt+2" },
      { label: "Search everything", shortcut: "mod+shift+f" },
    ],
  },
  {
    label: "Editing",
    items: [
      { label: "Bold", shortcut: "mod+b" },
      { label: "Insert link", shortcut: "mod+shift+l" },
      { label: "Save draft", shortcut: "mod+s" },
    ],
  },
];

const shortcutRecorderCode = `<div className="s-shortcut-demo">
  <div className="s-shortcut-panel">
    <section className="s-shortcut-settings" aria-label="Workspace shortcuts">
      <header className="s-shortcut-header">
        <h3 className="s-shortcut-title">Shortcuts</h3>
        <SegmentedControl
          label="Key style"
          value={platform}
          onValueChange={setPlatform}
          options={[
            { value: "mac", label: "Mac" },
            { value: "other", label: "Windows" },
          ]}
        />
      </header>
      <ShortcutRecorder
        label="Open command menu"
        platform={platform}
        value={commandMenu}
        onValueChange={setCommandMenu}
      />
      <ShortcutRecorder
        label="Create issue"
        platform={platform}
        value={createIssue}
        onValueChange={setCreateIssue}
      />
      <ShortcutRecorder
        label="Toggle sidebar"
        platform={platform}
        value={toggleSidebar}
        onValueChange={setToggleSidebar}
      />
      <p className="s-shortcut-ran" aria-live="polite">
        <span className="s-shortcut-ran-text" data-idle={ran ? undefined : ""}>
          {ran ? (
            ran
          ) : (
            <>
              Press <kbd>⌘</kbd>
              <kbd>K</kbd> here to open the command menu
            </>
          )}
        </span>
      </p>
    </section>
    <div className="s-shortcut-sheet">
      <ShortcutList groups={groups} platform={platform} />
    </div>
  </div>
</div>`;

function ShortcutRecorderDemo() {
  const [platform, setPlatform] = React.useState<"mac" | "other">("mac");
  const [commandMenu, setCommandMenu] = React.useState<string | null>("mod+k");
  const [createIssue, setCreateIssue] = React.useState<string | null>("alt+n");
  const [toggleSidebar, setToggleSidebar] = React.useState<string | null>("mod+.");
  const [ran, setRan] = React.useState("");

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setRan("Opened the command menu");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="s-shortcut-demo">
      <div className="s-shortcut-panel">
        <section className="s-shortcut-settings" aria-label="Workspace shortcuts">
          <header className="s-shortcut-header">
            <h3 className="s-shortcut-title">Shortcuts</h3>
            <SegmentedControl
              label="Key style"
              value={platform}
              onValueChange={(next) => setPlatform(next === "other" ? "other" : "mac")}
              options={[
                { value: "mac", label: "Mac" },
                { value: "other", label: "Windows" },
              ]}
            />
          </header>
          <ShortcutRecorder
            label="Open command menu"
            platform={platform}
            value={commandMenu}
            onValueChange={setCommandMenu}
          />
          <ShortcutRecorder
            label="Create issue"
            platform={platform}
            value={createIssue}
            onValueChange={setCreateIssue}
          />
          <ShortcutRecorder
            label="Toggle sidebar"
            platform={platform}
            value={toggleSidebar}
            onValueChange={setToggleSidebar}
          />
          <p className="s-shortcut-ran" aria-live="polite">
            <span className="s-shortcut-ran-text" data-idle={ran ? undefined : ""}>
              {ran ? (
                ran
              ) : (
                <>
                  Press <kbd>⌘</kbd>
                  <kbd>K</kbd> here to open the command menu
                </>
              )}
            </span>
          </p>
        </section>
        <div className="s-shortcut-sheet">
          <ShortcutList groups={shortcutGroups} platform={platform} />
        </div>
      </div>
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

  "form-field": [
    {
      title: "注册表单与就地校验",
      code: formFieldCode,
      node: <FormFieldDemo />,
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
      title: "就地编辑项目名称与描述",
      code: inlineEditCode,
      node: <InlineEditDemo />,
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
      title: "录制组合键与快捷键速查",
      code: shortcutRecorderCode,
      node: <ShortcutRecorderDemo />,
    },
  ],

};
