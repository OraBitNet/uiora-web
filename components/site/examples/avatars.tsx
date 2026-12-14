"use client";

import type { Example } from "./types";

const avatarCode = `<div className="s-avatar-showcase">
  {people.map((person) => (
    <div className="s-avatar-person" key={person.name}>
      <div className="s-avatar-image">
        <Avatar name={person.name} src={person.src} size={person.size} status={person.status} />
      </div>
      <strong>{person.name}</strong>
      <span>{person.label}</span>
    </div>
  ))}
</div>`;

const avatarGroupCode = `const [count, setCount] = React.useState(5);

<AvatarGroup members={team.slice(0, count)} label="Project team" max={4} />

<Button
  variant="secondary"
  size="sm"
  aria-label="Remove a person from the team"
  disabled={count <= 1}
  onClick={() => setCount((value) => Math.max(1, value - 1))}
>
  <UserMinus size={16} strokeWidth={1.75} />
</Button>
<Button
  variant="secondary"
  size="sm"
  aria-label="Add a person to the team"
  disabled={count >= team.length}
  onClick={() => setCount((value) => Math.min(team.length, value + 1))}
>
  <UserPlus size={16} strokeWidth={1.75} />
</Button>`;

const badgeCode = `<div className="s-badge-rows">
  <fieldset className="s-badge-row s-badge-preview" aria-label="Large">
    <Badge size="lg">Design system</Badge>
    <Badge size="lg" tone="info">Beta</Badge>
    <Badge size="lg" tone="success">Paid</Badge>
    <Badge size="lg" tone="warning">Trial ends soon</Badge>
    <Badge size="lg" tone="danger">Overdue</Badge>
  </fieldset>

  <fieldset className="s-badge-row s-badge-preview" aria-label="Medium">
    <Badge icon={<File />}>Draft</Badge>
    <Badge tone={approved ? "success" : "info"} icon={approved ? <Check /> : <Clock />}>
      {approved ? "Approved" : "In review"}
    </Badge>
    <Badge tone="success" icon={<Check />}>Ready</Badge>
    <Badge tone="warning" icon={<TriangleAlert />}>Needs attention</Badge>
    <Badge tone="danger" icon={<CircleX />}>Failed</Badge>
  </fieldset>

  <fieldset className="s-badge-row s-badge-preview" aria-label="Small">
    <Badge size="sm" dot>Archived</Badge>
    <Badge size="sm" tone="info" dot>Syncing</Badge>
    <Badge size="sm" tone="success" dot>Live</Badge>
    <Badge size="sm" tone="warning" dot>Delayed</Badge>
    <Badge size="sm" tone="danger" dot>Down</Badge>
  </fieldset>

  <fieldset className="s-badge-row s-badge-preview" aria-label="Method tags">
    <Badge color="teal" className="s-badge-method">GET</Badge>
    <Badge color="sky" className="s-badge-method">POST</Badge>
    <Badge color="orchid" className="s-badge-method">PUT</Badge>
    <Badge color="violet" className="s-badge-method">PATCH</Badge>
    <Badge color="rose" className="s-badge-method">DELETE</Badge>
  </fieldset>
</div>

<Button
  variant="secondary"
  size="sm"
  aria-pressed={approved}
  onClick={() => setApproved((value) => !value)}
>
  {approved ? "Reopen review" : "Approve review"}
</Button>`;

const kbdCode = `const [mode, setMode] = React.useState("mac");
const [done, setDone] = React.useState(null);

<div className="s-kbd-bar">
  <span className="s-kbd-bar-label">Show keys for</span>
  <SegmentedControl
    label="Keyboard"
    value={mode}
    onValueChange={setMode}
    options={[
      { value: "mac", label: "macOS" },
      { value: "pc", label: "Windows" },
    ]}
  />
</div>

<section className="s-kbd-panel" aria-label="Draft actions">
  <header className="s-kbd-head">
    <div className="s-kbd-title">
      <span className="s-kbd-name">Quarterly update</span>
      <span className="s-kbd-meta">To design, research and product</span>
    </div>
    <Badge tone={result.tone} size="sm" aria-live="polite">{result.badge}</Badge>
  </header>

  <ul className="s-kbd-list">
    {actions.map((action) => (
      <li key={action.id}>
        <button type="button" className="s-kbd-row" data-danger={action.id === "discard" || undefined}>
          <action.icon size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="s-kbd-label">{action.label}</span>
          <Kbd keys={action.keys} platform={mode} listen pressed={pressed === action.id} />
        </button>
      </li>
    ))}
  </ul>
</section>

<p className="s-kbd-hint">
  Try <Kbd keys="mod+s" size="sm" platform={mode} listen /> or{" "}
  <Kbd keys="mod+enter" size="sm" platform={mode} listen /> anywhere on this page.
</p>`;

const presenceCode = `const [people, setPeople] = React.useState(initial);
const [following, setFollowing] = React.useState(null);
const [simulate, setSimulate] = React.useState(true);

<div className="s-presence-header">
  <div className="s-presence-doc">
    <span className="s-presence-title">Q3 launch plan</span>
    <span className="s-presence-meta">
      {following ? <>Following {following.name}</> : "You and 5 others"}
    </span>
  </div>
  <PresenceStack
    people={people}
    selfId="jasmine-brooks"
    max={4}
    align="end"
    onPersonSelect={(person) => setFollowing(person)}
  />
</div>

<fieldset className="s-presence-controls" aria-label="Simulate people">
  <button type="button" className="s-presence-control" onClick={join}>
    <UserPlus size={16} strokeWidth={1.75} aria-hidden="true" />
    Someone joins
  </button>
  <button type="button" className="s-presence-control" onClick={leave}>
    <UserMinus size={16} strokeWidth={1.75} aria-hidden="true" />
    Someone leaves
  </button>
  <button type="button" className="s-presence-control" onClick={changeStatus}>
    Change a status
  </button>
  <button type="button" className="s-presence-control" aria-pressed={simulate} onClick={() => setSimulate((value) => !value)}>
    {simulate ? <Pause size={16} strokeWidth={1.75} aria-hidden="true" /> : <Play size={16} strokeWidth={1.75} aria-hidden="true" />}
    {simulate ? "Pause" : "Simulate"}
  </button>
</fieldset>`;

export const avatarsExamples: Record<string, Example[]> = {
  avatar: [
    {
      title: "尺寸与状态",
      demo: "AvatarSizes",
      code: avatarCode,
      block: true,
    },
  ],

  "avatar-group": [
    {
      title: "重叠、溢出与加减成员",
      demo: "TeamAvatarGroup",
      code: avatarGroupCode,
      block: true,
    },
  ],

  badge: [
    {
      title: "状态、尺寸与方法标签",
      demo: "BadgeStates",
      code: badgeCode,
      block: true,
    },
  ],

  kbd: [
    {
      title: "快捷键面板与实时按压",
      demo: "ShortcutPanel",
      code: kbdCode,
      block: true,
    },
  ],

  "presence-stack": [
    {
      title: "在场名单与实时模拟",
      demo: "PresenceRoster",
      code: presenceCode,
      block: true,
    },
  ],
};
