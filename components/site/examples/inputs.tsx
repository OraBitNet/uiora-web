import demos from "@/content/generated/examples.json";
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

const tagInputCode = `<TagInput
  label="标签"
  value={tags}
  onValueChange={setTags}
  description="按 Enter 或逗号添加"
/>`;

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

export const inputsExamples: Record<string, Example[]> = {
  input: [
    {
      title: "单行输入与实时计数",
      code: inputCode,
      demo: "LiveCount",
    },
    {
      title: "错误提示",
      code: inputErrorCode,
      demo: "ErrorState",
    },
  ],

  "form-field": [
    {
      title: "注册表单与就地校验",
      code: formFieldCode,
      demo: "Registration",
    },
  ],

  textarea: [
    {
      title: "多行输入与字数",
      code: textareaCode,
      demo: "Bio",
    },
  ],

  "password-field": [
    {
      title: "登录密码",
      code: passwordFieldCode,
      demo: "LoginPassword",
    },
  ],

  "password-strength": [
    {
      title: "新建密码与强度",
      code: passwordStrengthCode,
      demo: "NewPassword",
    },
  ],

  "search-field": [
    {
      title: "就地过滤",
      code: searchFieldCode,
      demo: "MemberSearch",
    },
  ],

  "expanding-search": [
    {
      title: "页头展开搜索",
      code: expandingSearchCode,
      demo: "HeaderSearch",
    },
  ],

  "inline-edit": [
    {
      title: "就地编辑项目名称与描述",
      code: inlineEditCode,
      demo: "ProjectSettings",
    },
  ],

  "number-field": [
    {
      title: "步进与拖动",
      code: numberFieldCode,
      demo: "Seats",
    },
  ],

  "money-input": [
    {
      title: "金额与快捷加数",
      code: moneyInputCode,
      demo: "Payment",
    },
  ],

  "phone-input": [
    {
      title: "带国家选择的号码",
      code: phoneInputCode,
      demo: "MobileNumber",
    },
  ],

  "scrub-input": [
    {
      title: "属性面板数值",
      code: scrubInputCode,
      demo: "FrameProperties",
    },
  ],

  "tag-input": [
    {
      title: "标签列表",
      code: tagInputCode,
      demo: "Tags",
    },
  ],

  "mention-input": [
    {
      title: "评论中的提及",
      code: mentionInputCode,
      demo: "Composer",
    },
  ],

  "shortcut-recorder": [
    {
      title: "录制组合键与快捷键速查",
      code: shortcutRecorderCode,
      demo: "Settings",
    },
  ],
  "card-mirror-form": [
    {
      title: "支付卡片表单",
      code: demos.items["card-mirror-form"].CardMirrorFormDemo,
      canvas: true,
      demo: "CardMirrorFormDemo",
    },
  ],
};
