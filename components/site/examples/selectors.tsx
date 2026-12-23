"use client";

import type { Example } from "./types";

const selectCode = `<Select
  label="地区"
  value={region}
  onValueChange={setRegion}
  options={options}
  description="影响结算货币与合规提示"
/>`;

const comboboxCode = `<Combobox
  label="时区"
  value={zone}
  onValueChange={setZone}
  options={options}
  description="输入城市或缩写筛选"
/>`;

const multiSelectCode = `<MultiSelect
  label="标签"
  value={labels}
  onValueChange={setLabels}
  options={options}
  maxVisible={2}
  description="超出部分收进 +N"
/>`;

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

const switchCode = `<Switch label="产品更新" checked={updates} onCheckedChange={setUpdates} />
<Switch label="安全提醒" checked={security} onCheckedChange={setSecurity} />
<Switch label="每周摘要" checked={digest} onCheckedChange={setDigest} />
<Switch label="短信通知（暂不可用）" disabled />`;

const checkboxCode = `<Checkbox label="包含归档项目" defaultChecked />
<Checkbox label="全选" checked="indeterminate" description="3 项中已选 2 项" />
<Checkbox label="发送邮件通知" description="仅在有人提到你时通知" />
<Checkbox label="同步到团队空间" disabled />`;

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

const quantityMorphCode = `<section className="s-demo-card s-demo-card-menu" aria-labelledby={titleId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={titleId} className="s-demo-title">Tonight’s menu</h3>
      <p className="s-demo-meta">Table 12 · service until 10:30</p>
    </div>
    <span className="s-demo-menu-count">
      {Object.values(quantities).reduce((sum, value) => sum + value, 0)} items
    </span>
  </div>
  <div className="s-demo-menu">
    {dishes.map((dish) => (
      <article className="s-demo-menu-row" key={dish.id}>
        <img className="s-demo-menu-photo" src={dish.image} alt="" />
        <div className="s-demo-menu-copy">
          <div className="s-demo-menu-title">
            <h4>{dish.name}</h4>
            <span>{dish.price}</span>
          </div>
          <p>{dish.detail}</p>
        </div>
        <QuantityMorph
          value={quantities[dish.id] ?? 0}
          onValueChange={(value) => setQuantity(dish.id, value)}
          min={1}
          max={8}
          addLabel="Add"
          label={\`\${dish.name} quantity\`}
          size="sm"
        />
      </article>
    ))}
  </div>
</section>`;

export const selectorsExamples: Record<string, Example[]> = {
  select: [
    {
      title: "带说明的地区选择",
      code: selectCode,
      demo: "Region",
    },
  ],

  combobox: [
    {
      title: "可搜索的时区",
      code: comboboxCode,
      demo: "Timezone",
    },
  ],

  "multi-select": [
    {
      title: "多标签字段",
      code: multiSelectCode,
      demo: "Labels",
    },
  ],

  "morph-select": [
    {
      title: "问题属性与活动记录",
      code: morphSelectCode,
      demo: "IssueProperties",
    },
  ],

  "chip-group": [
    {
      title: "按主题筛选资源",
      code: chipGroupCode,
      demo: "Topics",
    },
  ],

  switch: [
    {
      title: "通知设置",
      code: switchCode,
      demo: "Notifications",
    },
  ],

  checkbox: [
    {
      title: "复选与半选",
      code: checkboxCode,
      demo: "Archived",
    },
  ],

  "radio-group": [
    {
      title: "评审模式",
      code: radioGroupCode,
      demo: "ReviewMode",
    },
  ],

  "radio-cards": [
    {
      title: "方案与配送方式",
      code: radioCardsCode,
      demo: "Plans",
    },
  ],

  "segmented-control": [
    {
      title: "项目视图",
      code: segmentedControlCode,
      demo: "ProjectView",
    },
  ],

  rating: [
    {
      title: "交接评分与备注",
      code: ratingCode,
      demo: "Handoff",
    },
  ],

  "toggle-group": [
    {
      title: "文本样式与对齐",
      code: toggleGroupCode,
      demo: "TextStyle",
    },
  ],

  "billing-toggle": [
    {
      title: "按月与按年订阅",
      code: billingToggleCode,
      demo: "Plans",
    },
  ],

  "quantity-morph": [
    {
      title: "菜单加购数量",
      code: quantityMorphCode,
      demo: "TonightsMenu",
    },
  ],
};
