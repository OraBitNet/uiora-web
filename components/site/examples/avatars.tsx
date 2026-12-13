"use client";

import * as React from "react";
import {
  Check,
  CircleX,
  Clock,
  Copy,
  File,
  Pause,
  Play,
  Send,
  Trash2,
  TriangleAlert,
  UserMinus,
  UserPlus,
  X,
} from "lucide-react";

import { Avatar } from "@/components/uiora/avatar/avatar";
import { AvatarGroup } from "@/components/uiora/avatar-group/avatar-group";
import { Badge } from "@/components/uiora/badge/badge";
import type { BadgeTone } from "@/components/uiora/badge/badge";
import { Button } from "@/components/uiora/button/button";
import { Kbd } from "@/components/uiora/kbd/kbd";
import { PresenceStack } from "@/components/uiora/presence-stack/presence-stack";
import type {
  PresencePerson,
  PresenceStatus,
} from "@/components/uiora/presence-stack/presence-stack";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";

import type { Example } from "./types";

function random<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/* Avatar ----------------------------------------------------------------- */

const avatarPeople = [
  {
    name: "Emma Collins",
    src: "/media/people/emma-collins.svg",
    size: "sm" as const,
    label: "Small",
    status: "online" as const,
  },
  {
    name: "Marcus Johnson",
    src: "/media/people/marcus-johnson.svg",
    size: "md" as const,
    label: "Medium",
    status: "offline" as const,
  },
  {
    name: "Ava Mitchell",
    src: "/media/people/ava-mitchell.svg",
    size: "lg" as const,
    label: "Large",
    status: undefined,
  },
];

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

function AvatarDemo() {
  return (
    <div className="s-avatar-showcase">
      {avatarPeople.map((person) => (
        <div className="s-avatar-person" key={person.name}>
          <div className="s-avatar-image">
            <Avatar
              name={person.name}
              src={person.src}
              size={person.size}
              status={person.status}
            />
          </div>
          <strong>{person.name}</strong>
          <span>{person.label}</span>
        </div>
      ))}
    </div>
  );
}

/* Avatar group ----------------------------------------------------------- */

const team = [
  { name: "Emma Collins", src: "/media/people/emma-collins.svg", status: "online" as const },
  { name: "Marcus Johnson", src: "/media/people/marcus-johnson.svg", status: "online" as const },
  { name: "Ava Mitchell", src: "/media/people/ava-mitchell.svg", status: "offline" as const },
  { name: "Ari Singh" },
  { name: "Noah Williams" },
  { name: "Sofia Ramirez", src: "/media/people/sofia-ramirez.svg", status: "online" as const },
  { name: "Jasmine Brooks", src: "/media/people/jasmine-brooks.svg" },
];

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

function AvatarGroupDemo() {
  const [count, setCount] = React.useState(5);
  const removeRef = React.useRef<HTMLButtonElement>(null);
  const addRef = React.useRef<HTMLButtonElement>(null);

  const step = (delta: number) => {
    const next = Math.min(team.length, Math.max(1, count + delta));
    setCount(next);
    if (next === 1) removeRef.current?.focus();
    if (next === team.length) addRef.current?.focus();
  };

  return (
    <div className="s-avatar-group-demo">
      <AvatarGroup members={team.slice(0, count)} label="Project team" max={4} />
      <div className="s-demo-icon-controls">
        <Button
          ref={removeRef}
          variant="secondary"
          size="sm"
          aria-label="Remove a person from the team"
          disabled={count <= 1}
          onClick={() => step(-1)}
        >
          <UserMinus size={16} strokeWidth={1.75} />
        </Button>
        <Button
          ref={addRef}
          variant="secondary"
          size="sm"
          aria-label="Add a person to the team"
          disabled={count >= team.length}
          onClick={() => step(1)}
        >
          <UserPlus size={16} strokeWidth={1.75} />
        </Button>
      </div>
    </div>
  );
}

/* Badge ------------------------------------------------------------------ */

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

function BadgeDemo() {
  const [approved, setApproved] = React.useState(false);

  return (
    <div className="s-badge-demo">
      <div className="s-badge-rows">
        <fieldset className="s-badge-row s-badge-preview" aria-label="Large">
          <Badge size="lg">Design system</Badge>
          <Badge size="lg" tone="info">
            Beta
          </Badge>
          <Badge size="lg" tone="success">
            Paid
          </Badge>
          <Badge size="lg" tone="warning">
            Trial ends soon
          </Badge>
          <Badge size="lg" tone="danger">
            Overdue
          </Badge>
        </fieldset>

        <fieldset className="s-badge-row s-badge-preview" aria-label="Medium">
          <Badge icon={<File />}>Draft</Badge>
          <Badge
            tone={approved ? "success" : "info"}
            icon={approved ? <Check /> : <Clock />}
          >
            {approved ? "Approved" : "In review"}
          </Badge>
          <Badge tone="success" icon={<Check />}>
            Ready
          </Badge>
          <Badge tone="warning" icon={<TriangleAlert />}>
            Needs attention
          </Badge>
          <Badge tone="danger" icon={<CircleX />}>
            Failed
          </Badge>
        </fieldset>

        <fieldset className="s-badge-row s-badge-preview" aria-label="Small">
          <Badge size="sm" dot>
            Archived
          </Badge>
          <Badge size="sm" tone="info" dot>
            Syncing
          </Badge>
          <Badge size="sm" tone="success" dot>
            Live
          </Badge>
          <Badge size="sm" tone="warning" dot>
            Delayed
          </Badge>
          <Badge size="sm" tone="danger" dot>
            Down
          </Badge>
        </fieldset>

        <fieldset
          className="s-badge-row s-badge-preview"
          aria-label="Method tags"
        >
          <Badge color="teal" className="s-badge-method">
            GET
          </Badge>
          <Badge color="sky" className="s-badge-method">
            POST
          </Badge>
          <Badge color="orchid" className="s-badge-method">
            PUT
          </Badge>
          <Badge color="violet" className="s-badge-method">
            PATCH
          </Badge>
          <Badge color="rose" className="s-badge-method">
            DELETE
          </Badge>
        </fieldset>
      </div>

      <Button
        variant="secondary"
        size="sm"
        aria-pressed={approved}
        onClick={() => setApproved((value) => !value)}
      >
        {approved ? "Reopen review" : "Approve review"}
      </Button>
    </div>
  );
}

/* Kbd -------------------------------------------------------------------- */

const kbdActions = [
  { id: "save", label: "Save draft", keys: "mod+s", icon: File },
  { id: "duplicate", label: "Duplicate", keys: "mod+d", icon: Copy },
  { id: "send", label: "Send to team", keys: "mod+enter", icon: Send },
  { id: "discard", label: "Discard changes", keys: "mod+backspace", icon: Trash2 },
] as const;

type KbdActionId = (typeof kbdActions)[number]["id"];

const kbdResult: Record<KbdActionId, { badge: string; tone: BadgeTone }> = {
  save: { badge: "Saved", tone: "success" },
  duplicate: { badge: "Copy created", tone: "neutral" },
  send: { badge: "Sent to 4 people", tone: "info" },
  discard: { badge: "Changes discarded", tone: "warning" },
};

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

function KbdDemo() {
  const [mode, setMode] = React.useState<"mac" | "pc">("mac");
  const [done, setDone] = React.useState<KbdActionId | null>(null);
  const [flash, setFlash] = React.useState<{ id: KbdActionId; at: number } | null>(null);
  const [pressed, setPressed] = React.useState<KbdActionId | null>(null);
  const flashTimer = React.useRef(0);

  React.useEffect(() => () => window.clearTimeout(flashTimer.current), []);

  React.useEffect(() => {
    if (!/mac/i.test(navigator.userAgent)) setMode("pc");
  }, []);

  const trigger = (id: KbdActionId, source: "click" | "key") => {
    setDone(id);
    setFlash((current) => ({ id, at: (current?.at ?? 0) + 1 }));
    if (source === "click") {
      setPressed(id);
      window.clearTimeout(flashTimer.current);
      flashTimer.current = window.setTimeout(() => setPressed(null), 150);
    }
  };

  const result = done ? kbdResult[done] : { badge: "Draft", tone: "neutral" as const };

  return (
    <div className="s-kbd-demo">
      <div className="s-kbd-bar">
        <span className="s-kbd-bar-label">Show keys for</span>
        <SegmentedControl
          label="Keyboard"
          value={mode}
          onValueChange={(value) => setMode(value === "pc" ? "pc" : "mac")}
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
          <Badge tone={result.tone} size="sm" aria-live="polite">
            {result.badge}
          </Badge>
        </header>

        <ul className="s-kbd-list">
          {kbdActions.map((action) => {
            const Icon = action.icon;
            return (
              <li key={action.id}>
                <button
                  type="button"
                  className="s-kbd-row"
                  data-danger={action.id === "discard" || undefined}
                  onClick={() => trigger(action.id, "click")}
                >
                  {flash?.id === action.id ? (
                    <span className="s-kbd-flash" aria-hidden="true" key={flash.at} />
                  ) : null}
                  <Icon className="s-kbd-icon" size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span className="s-kbd-label">{action.label}</span>
                  <Kbd
                    keys={action.keys}
                    platform={mode}
                    listen
                    pressed={pressed === action.id}
                    onTrigger={() => trigger(action.id, "key")}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="s-kbd-hint">
        Try <Kbd keys="mod+s" size="sm" platform={mode} listen /> or{" "}
        <Kbd keys="mod+enter" size="sm" platform={mode} listen /> anywhere on this
        page. Each cap presses while its key is held.
      </p>
    </div>
  );
}

/* Presence stack --------------------------------------------------------- */

const presenceRoster = [
  { id: "emma-collins", name: "Emma Collins", src: "/media/people/emma-collins.svg" },
  { id: "marcus-johnson", name: "Marcus Johnson", src: "/media/people/marcus-johnson.svg" },
  { id: "jasmine-brooks", name: "Jasmine Brooks", src: "/media/people/jasmine-brooks.svg" },
  { id: "olivia-bennett", name: "Olivia Bennett", src: "/media/people/olivia-bennett.svg" },
  { id: "sofia-ramirez", name: "Sofia Ramirez", src: "/media/people/sofia-ramirez.svg" },
  { id: "ryan-sullivan", name: "Ryan Sullivan", src: "/media/people/ryan-sullivan.svg" },
  { id: "hannah-walsh", name: "Hannah Walsh", src: "/media/people/hannah-walsh.svg" },
  { id: "chloe-nguyen", name: "Chloe Nguyen", src: "/media/people/chloe-nguyen.svg" },
  { id: "ava-mitchell", name: "Ava Mitchell", src: "/media/people/ava-mitchell.svg" },
  { id: "daniel-kim", name: "Daniel Kim", src: "/media/people/daniel-kim.svg" },
  { id: "jordan-reyes", name: "Jordan Reyes", src: "/media/people/jordan-reyes.svg" },
  { id: "mateo-alvarez", name: "Mateo Alvarez", src: "/media/people/mateo-alvarez.svg" },
  { id: "tyler-hayes", name: "Tyler Hayes", src: "/media/people/tyler-hayes.svg" },
  { id: "andre-williams", name: "Andre Williams", src: "/media/people/andre-williams.svg" },
  { id: "nathan-cole", name: "Nathan Cole", src: "/media/people/nathan-cole.svg" },
  { id: "diane-foster", name: "Diane Foster", src: "/media/people/diane-foster.svg" },
];

const presenceSelf = "jasmine-brooks";
const presencePages = ["Pricing", "Launch checklist", "Timeline", "Press kit", "Budget", "Risks"];

function presencePerson(
  id: string,
  status: PresenceStatus,
  page: string,
): PresencePerson {
  const person = presenceRoster.find((item) => item.id === id);
  if (!person) throw new Error(`Unknown person: ${id}`);
  const detail =
    id === presenceSelf
      ? "Viewing Overview"
      : status === "active"
        ? `Editing ${page}`
        : status === "typing"
          ? `Commenting on ${page}`
          : "Away for a few minutes";
  return { ...person, status, detail };
}

const presenceInitial: PresencePerson[] = [
  presencePerson(presenceSelf, "active", "Overview"),
  presencePerson("emma-collins", "typing", "Pricing"),
  presencePerson("marcus-johnson", "active", "Launch checklist"),
  presencePerson("sofia-ramirez", "idle", "Budget"),
  presencePerson("daniel-kim", "active", "Timeline"),
  presencePerson("chloe-nguyen", "active", "Risks"),
];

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

function PresenceDemo() {
  const [people, setPeople] = React.useState(presenceInitial);
  const [following, setFollowing] = React.useState<string | null>(null);
  const [simulate, setSimulate] = React.useState(true);
  const peopleRef = React.useRef(people);

  React.useEffect(() => {
    peopleRef.current = people;
  }, [people]);

  const join = React.useCallback(() => {
    setPeople((current) => {
      const candidates = presenceRoster.filter(
        (person) => !current.some((here) => here.id === person.id),
      );
      if (candidates.length === 0) return current;
      const next = presencePerson(
        random(candidates).id,
        random(["active", "active", "typing"]),
        random(presencePages),
      );
      return [current[0], next, ...current.slice(1)];
    });
  }, []);

  const leave = React.useCallback(() => {
    setPeople((current) => {
      const candidates = current.filter((person) => person.id !== presenceSelf);
      if (candidates.length === 0) return current;
      const target = random(candidates);
      return current.filter((person) => person.id !== target.id);
    });
  }, []);

  const changeStatus = React.useCallback(() => {
    setPeople((current) => {
      const candidates = current.filter((person) => person.id !== presenceSelf);
      if (candidates.length === 0) return current;
      const target = random(candidates);
      const nextStatus = random(
        (["active", "idle", "typing"] as const).filter(
          (status) => status !== (target.status ?? "active"),
        ),
      );
      return current.map((person) =>
        person.id === target.id
          ? presencePerson(person.id, nextStatus, random(presencePages))
          : person,
      );
    });
  }, []);

  React.useEffect(() => {
    if (!simulate) return;
    const timer = window.setInterval(() => {
      const count = peopleRef.current.length;
      const roll = Math.random();
      if (count < 4 || (roll < 0.34 && count < 10)) join();
      else if (roll < 0.6 && count > 3) leave();
      else changeStatus();
    }, 2200);
    return () => window.clearInterval(timer);
  }, [simulate, join, leave, changeStatus]);

  const followed = people.find((person) => person.id === following) ?? null;
  const others = people.length - 1;

  return (
    <div className="s-presence-demo">
      <div className="s-presence-header">
        <div className="s-presence-doc">
          <span className="s-presence-title">Q3 launch plan</span>
          <span className="s-presence-meta">
            {followed ? (
              <>
                Following {followed.name}
                <button
                  type="button"
                  className="s-presence-stop"
                  aria-label={`Stop following ${followed.name}`}
                  onClick={() => setFollowing(null)}
                >
                  <X size={14} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </>
            ) : others === 0 ? (
              "Only you"
            ) : (
              `You and ${others} ${others === 1 ? "other" : "others"}`
            )}
          </span>
        </div>
        <PresenceStack
          people={people}
          max={4}
          align="end"
          selfId={presenceSelf}
          onPersonSelect={(person) => {
            if (person.id !== presenceSelf) setFollowing(person.id);
          }}
        />
      </div>

      <fieldset className="s-presence-controls" aria-label="Simulate people">
        <button
          type="button"
          className="s-presence-control"
          onClick={join}
          disabled={people.length >= presenceRoster.length}
        >
          <UserPlus size={16} strokeWidth={1.75} aria-hidden="true" />
          Someone joins
        </button>
        <button
          type="button"
          className="s-presence-control"
          onClick={leave}
          disabled={people.length <= 1}
        >
          <UserMinus size={16} strokeWidth={1.75} aria-hidden="true" />
          Someone leaves
        </button>
        <button
          type="button"
          className="s-presence-control"
          onClick={changeStatus}
          disabled={people.length <= 1}
        >
          Change a status
        </button>
        <button
          type="button"
          className="s-presence-control"
          aria-pressed={simulate}
          onClick={() => setSimulate((value) => !value)}
        >
          {simulate ? (
            <Pause size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Play size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
          {simulate ? "Pause" : "Simulate"}
        </button>
      </fieldset>
    </div>
  );
}

/* Registry --------------------------------------------------------------- */

export const avatarsExamples: Record<string, Example[]> = {
  avatar: [
    {
      title: "尺寸与状态",
      node: <AvatarDemo />,
      code: avatarCode,
      block: true,
    },
  ],

  "avatar-group": [
    {
      title: "重叠、溢出与加减成员",
      node: <AvatarGroupDemo />,
      code: avatarGroupCode,
      block: true,
    },
  ],

  badge: [
    {
      title: "状态、尺寸与方法标签",
      node: <BadgeDemo />,
      code: badgeCode,
      block: true,
    },
  ],

  kbd: [
    {
      title: "快捷键面板与实时按压",
      node: <KbdDemo />,
      code: kbdCode,
      block: true,
    },
  ],

  "presence-stack": [
    {
      title: "在场名单与实时模拟",
      node: <PresenceDemo />,
      code: presenceCode,
      block: true,
    },
  ],
};