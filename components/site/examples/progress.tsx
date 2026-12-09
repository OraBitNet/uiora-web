"use client";

import * as React from "react";
import { Check, RotateCcw, Upload } from "lucide-react";

import { Button } from "@/registry/uiora/button/button";
import { Countdown, toEpoch } from "@/registry/uiora/countdown/countdown";
import { Input } from "@/registry/uiora/input/input";
import { OnboardingChecklist } from "@/registry/uiora/onboarding-checklist/onboarding-checklist";
import type { OnboardingStep } from "@/registry/uiora/onboarding-checklist/onboarding-checklist";
import { Progress } from "@/registry/uiora/progress/progress";
import { SegmentedControl } from "@/registry/uiora/segmented-control/segmented-control";
import { Skeleton } from "@/registry/uiora/skeleton/skeleton";
import { Stepper } from "@/registry/uiora/stepper/stepper";
import type { StepperOrientation } from "@/registry/uiora/stepper/stepper";
import { UsageMeter } from "@/registry/uiora/usage-meter/usage-meter";

import type { Example } from "./types";

/* Progress --------------------------------------------------------------- */

const progressCode = `const [value, setValue] = React.useState(68);
const done = value >= 100;

<Progress value={value} label="Preparing your workspace" showValue />

<Button
  variant="ghost"
  size="sm"
  onClick={() => setValue(done ? 0 : Math.min(100, value + 8))}
>
  {done ? "Restart" : "Advance"}
</Button>

<span aria-live="polite">{done ? "Workspace ready" : "Processing securely"}</span>`;

function ProgressDemo() {
  const [value, setValue] = React.useState(68);
  const done = value >= 100;

  return (
    <div className="s-progress-canvas">
      <div className="s-progress-progress">
        <Progress value={value} label="Preparing your workspace" showValue />
        <div className="s-progress-row">
          <button
            type="button"
            className="s-progress-quiet"
            onClick={() => setValue(done ? 0 : Math.min(100, value + 8))}
          >
            <span className="s-progress-swap">
              <span className="s-progress-swap-reserve" aria-hidden="true">
                Advance
              </span>
              <span className="s-progress-swap-reserve" aria-hidden="true">
                Restart
              </span>
              <span className="s-progress-swap-actual">{done ? "Restart" : "Advance"}</span>
            </span>
          </button>
          <span className="s-progress-result" aria-live="polite">
            {done ? "Workspace ready" : "Processing securely"}
          </span>
        </div>
      </div>
    </div>
  );
}

/* Skeleton --------------------------------------------------------------- */

const skeletonCode = `const [loading, setLoading] = React.useState(true);
const timer = React.useRef(0);

React.useEffect(() => {
  timer.current = window.setTimeout(() => setLoading(false), 1600);
  return () => window.clearTimeout(timer.current);
}, []);

const reload = () => {
  window.clearTimeout(timer.current);
  setLoading(true);
  timer.current = window.setTimeout(() => setLoading(false), 1600);
};

<Skeleton avatar label="Loading project summary" loading={loading}>
  <div className="s-progress-skeleton-loaded">
    <img className="s-avatar s-avatar-lg" src="/avatars/jasmine.svg" alt="" />
    <div>
      <strong>Quarterly launch</strong>
      <p>Emma shared the final interaction pass. Three files are ready for review.</p>
    </div>
  </div>
</Skeleton>

<span aria-live="polite">{loading ? "Loading project summary" : "Updated just now"}</span>
<Button variant="ghost" size="sm" onClick={reload}>
  Reload
</Button>`;

function SkeletonDemo() {
  const [loading, setLoading] = React.useState(true);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    timer.current = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(timer.current);
  }, []);

  const reload = () => {
    window.clearTimeout(timer.current);
    setLoading(true);
    timer.current = window.setTimeout(() => setLoading(false), 1600);
  };

  return (
    <div className="s-progress-canvas">
      <div className="s-progress-skeleton">
        <Skeleton avatar label="Loading project summary" loading={loading}>
          <div className="s-progress-skeleton-loaded">
            <img className="s-avatar s-avatar-lg" src="/avatars/jasmine.svg" alt="" />
            <div>
              <strong>Quarterly launch</strong>
              <p>Emma shared the final interaction pass. Three files are ready for review.</p>
            </div>
          </div>
        </Skeleton>
        <div className="s-progress-skeleton-footer">
          <span className="s-progress-muted" aria-live="polite">
            {loading ? "Loading project summary" : "Updated just now"}
          </span>
          <button type="button" className="s-progress-quiet" onClick={reload}>
            Reload
          </button>
        </div>
      </div>
    </div>
  );
}

/* Stepper ---------------------------------------------------------------- */

const setupSteps = [
  { id: "profile", label: "Profile", description: "Your name and photo" },
  { id: "workspace", label: "Workspace", description: "Name and web address" },
  { id: "team", label: "Team", description: "Invite collaborators" },
  { id: "review", label: "Review", description: "Confirm and finish" },
];

const setupPeople = [
  { id: "marcus", name: "Marcus Johnson", first: "Marcus", photo: "/avatars/nathan.svg" },
  { id: "ava", name: "Ava Mitchell", first: "Ava", photo: "/avatars/chloe.svg" },
  { id: "sofia", name: "Sofia Ramirez", first: "Sofia", photo: "/avatars/jasmine.svg" },
  { id: "jasmine", name: "Jasmine Brooks", first: "Jasmine", photo: "/avatars/jordan.svg" },
];

const stepperCode = `const [current, setCurrent] = React.useState(1);
const [errors, setErrors] = React.useState({});

const submit = (event) => {
  event.preventDefault();
  if (current >= steps.length) return setCurrent(0);
  const id = steps[current].id;
  const error =
    id === "profile" && !name.trim() ? "Add your name"
    : id === "workspace" && !workspace.trim() ? "Add a workspace name"
    : id === "workspace" && slug.length < 3 ? "Use 3 or more letters"
    : undefined;
  setErrors((previous) => ({ ...previous, [id]: error }));
  if (error) return;
  setCurrent(current + 1);
};

<Stepper
  steps={steps.map((step) => ({ ...step, error: errors[step.id] }))}
  current={current}
  label="Workspace setup"
  onStepSelect={setCurrent}
/>

<Button
  variant="secondary"
  disabled={current === 0}
  onClick={() => setCurrent(Math.max(0, current - 1))}
>
  Back
</Button>
<Button type="submit">
  {current >= steps.length ? "Start over" : "Continue"}
</Button>`;

function StepperDemo() {
  const [orientation, setOrientation] = React.useState<StepperOrientation>("horizontal");
  const [narrow, setNarrow] = React.useState(false);
  const [current, setCurrent] = React.useState(1);
  const [name, setName] = React.useState("Emma Collins");
  const [workspace, setWorkspace] = React.useState("");
  const [invited, setInvited] = React.useState<string[]>(["marcus", "ava"]);
  const [errors, setErrors] = React.useState<Record<string, string | undefined>>({});

  const card = React.useRef<HTMLElement>(null);
  const nameInput = React.useRef<HTMLInputElement>(null);
  const workspaceInput = React.useRef<HTMLInputElement>(null);
  const continueButton = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const node = card.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => setNarrow(entry.contentRect.width <= 544));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const done = current >= setupSteps.length;
  const slug = workspace
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const owner = name.trim() || "Emma Collins";
  const workspaceName = workspace.trim() || "Your workspace";
  const guests = setupPeople.filter((person) => invited.includes(person.id));
  const guestNames =
    guests.length < 2
      ? guests.map((person) => person.first).join("")
      : `${guests
          .slice(0, -1)
          .map((person) => person.first)
          .join(", ")} and ${guests[guests.length - 1].first}`;
  const steps = setupSteps.map((step) => ({ ...step, error: errors[step.id] }));

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (done) {
      setName("Emma Collins");
      setWorkspace("");
      setInvited(["marcus", "ava"]);
      setErrors({});
      setCurrent(0);
      return;
    }
    const id = setupSteps[current].id;
    const error =
      id === "profile" && !name.trim()
        ? "Add your name"
        : id === "workspace" && !workspace.trim()
          ? "Add a workspace name"
          : id === "workspace" && slug.length < 3
            ? "Use 3 or more letters"
            : undefined;
    setErrors((previous) => ({ ...previous, [id]: error }));
    if (error) {
      if (id === "profile") nameInput.current?.focus();
      if (id === "workspace") workspaceInput.current?.focus();
      return;
    }
    setCurrent(current + 1);
  };

  return (
    <div className="s-progress-canvas">
      <section ref={card} className="s-progress-stepper-card">
        <header className="s-progress-stepper-header">
          <h3 className="s-progress-stepper-title">Set up your workspace</h3>
          <SegmentedControl
            label="Orientation"
            options={[
              { value: "horizontal", label: "Horizontal" },
              { value: "vertical", label: "Vertical" },
            ]}
            value={orientation}
            onValueChange={(value) => setOrientation(value as StepperOrientation)}
          />
        </header>
        <div
          className="s-progress-stepper-body"
          data-orientation={orientation}
          data-narrow={narrow || undefined}
        >
          <Stepper
            steps={steps}
            current={current}
            orientation={orientation}
            compact={orientation === "vertical" && narrow}
            label="Workspace setup"
            onStepSelect={setCurrent}
          />
          <form className="s-progress-panel" onSubmit={submit} noValidate>
            <div className="s-progress-stage">
              {done ? (
                <div className="s-progress-pane" key="done">
                  <div className="s-progress-done">
                    <h4 className="s-progress-done-title">
                      <Check className="s-progress-done-icon" size={18} strokeWidth={2.25} aria-hidden="true" />
                      {workspaceName} is ready
                    </h4>
                    <p className="s-progress-done-copy">
                      {guests.length
                        ? `Invites are queued for ${guestNames}.`
                        : "You can invite your team at any time."}
                    </p>
                  </div>
                </div>
              ) : current === 0 ? (
                <div className="s-progress-pane" key="profile">
                  <div className="s-progress-profile">
                    <img className="s-progress-photo" src="/avatars/chloe.svg" alt="" />
                    <div className="s-progress-grow">
                      <Input
                        ref={nameInput}
                        label="Full name"
                        placeholder="Emma Collins"
                        autoComplete="name"
                        value={name}
                        error={errors.profile}
                        onChange={(event) => {
                          setName(event.target.value);
                          setErrors((previous) => ({ ...previous, profile: undefined }));
                        }}
                      />
                    </div>
                  </div>
                </div>
              ) : current === 1 ? (
                <div className="s-progress-pane" key="workspace">
                  <Input
                    ref={workspaceInput}
                    label="Workspace name"
                    placeholder="Northwind Studio"
                    autoComplete="organization"
                    value={workspace}
                    error={errors.workspace}
                    onChange={(event) => {
                      setWorkspace(event.target.value);
                      setErrors((previous) => ({ ...previous, workspace: undefined }));
                    }}
                  />
                  <p className="s-progress-url">
                    <span className="s-progress-url-base">northwind.studio/</span>
                    {slug || "your-workspace"}
                  </p>
                </div>
              ) : current === 2 ? (
                <div className="s-progress-pane" key="team">
                  <p className="s-progress-field-label">Invite teammates</p>
                  <div className="s-progress-people">
                    {setupPeople.map((person) => {
                      const selected = invited.includes(person.id);
                      return (
                        <button
                          key={person.id}
                          type="button"
                          className="s-progress-person"
                          aria-pressed={selected}
                          onClick={() =>
                            setInvited((previous) =>
                              previous.includes(person.id)
                                ? previous.filter((id) => id !== person.id)
                                : setupPeople
                                    .map((item) => item.id)
                                    .filter((id) => id === person.id || previous.includes(id)),
                            )
                          }
                        >
                          <span className="s-progress-person-photo">
                            <img className="s-avatar" src={person.photo} alt="" />
                            {selected ? (
                              <span className="s-progress-badge" aria-hidden="true">
                                <Check size={10} strokeWidth={3} />
                              </span>
                            ) : null}
                          </span>
                          <span className="s-progress-person-name">{person.first}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="s-progress-hint">
                    <span className="s-progress-hint-count">
                      {guests.length} of {setupPeople.length} selected
                    </span>
                  </p>
                  <p className="s-progress-sr-only" aria-live="polite">
                    {guests.length} of {setupPeople.length} selected.
                  </p>
                </div>
              ) : (
                <div className="s-progress-pane" key="review">
                  <dl className="s-progress-summary">
                    <div>
                      <dt>Owner</dt>
                      <dd>{owner}</dd>
                    </div>
                    <div>
                      <dt>Workspace</dt>
                      <dd>{workspaceName}</dd>
                    </div>
                    <div>
                      <dt>Address</dt>
                      <dd>
                        northwind.studio/{slug || "your-workspace"}
                      </dd>
                    </div>
                    <div>
                      <dt>Invites</dt>
                      <dd>
                        {guests.length ? (
                          <span className="s-progress-guests">
                            <span className="s-progress-guest-stack">
                              {guests.map((person) => (
                                <img
                                  key={person.id}
                                  className="s-progress-guest"
                                  src={person.photo}
                                  alt=""
                                />
                              ))}
                            </span>
                            <span className="s-progress-guest-names">{guestNames}</span>
                          </span>
                        ) : (
                          "No invites yet"
                        )}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
            <div className="s-progress-stepper-actions">
              <Button
                variant="secondary"
                type="button"
                disabled={current === 0}
                onClick={() => {
                  if (current <= 1) continueButton.current?.focus();
                  setCurrent(Math.max(0, current - 1));
                }}
              >
                Back
              </Button>
              <Button ref={continueButton} type="submit">
                {done ? "Start over" : current === setupSteps.length - 1 ? "Finish setup" : "Continue"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

/* Countdown -------------------------------------------------------------- */

const countdownCode = `const keynote = useNextKeynote(); // next Tuesday, 10:00 AM PT
const [override, setOverride] = React.useState<number | null>(null);
const target = override ?? keynote;

<Countdown target={target} label="Keynote starts in" completeLabel="Live now" />

{sessions.map((session) => (
  <li key={session.title}>
    <span>{session.title}</span>
    <Countdown
      variant="compact"
      target={keynote + session.offset}
      label={\`\${session.title} starts in\`}
      completeLabel="Live"
    />
  </li>
))}

<Button variant="secondary" size="sm" onClick={() => setOverride(Date.now() + 10_500)}>
  Skip to final 10 seconds
</Button>`;

const PACIFIC = "America/Los_Angeles";

const keynoteMeta = new Intl.DateTimeFormat("en-US", {
  timeZone: PACIFIC,
  weekday: "short",
  month: "short",
  day: "numeric",
});

const keynoteDay = new Intl.DateTimeFormat("en-US", {
  timeZone: PACIFIC,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
});

let keynoteCache: string | null = null;

function nextKeynote() {
  if (keynoteCache) return keynoteCache;
  const now = Date.now();
  for (let day = 2; day < 10; day += 1) {
    const parts = Object.fromEntries(
      keynoteDay.formatToParts(new Date(now + 86_400_000 * day)).map((part) => [part.type, part.value]),
    );
    if (parts.weekday === "Tue") {
      keynoteCache = `${parts.year}-${parts.month}-${parts.day}T10:00:00`;
      break;
    }
  }
  return keynoteCache ?? new Date(now + 432_000_000).toISOString();
}

const noSubscribe = () => () => {};

function useKeynote() {
  return React.useSyncExternalStore(noSubscribe, nextKeynote, () => null);
}

const keynoteSessions = [
  { title: "Keynote", offset: 0 },
  { title: "Design systems deep dive", offset: 54e5 },
  { title: "Live Q&A with the team", offset: 117e5 },
];

function CountdownDemo() {
  const keynote = useKeynote();
  const [override, setOverride] = React.useState<number | null>(null);
  const [live, setLive] = React.useState(false);
  const base = keynote === null ? null : toEpoch(keynote, PACIFIC);
  const target = override ?? base;

  return (
    <div className="s-progress-canvas">
      <section className="s-progress-countdown-card">
        <div className="s-progress-countdown-head">
          <h3 className="s-progress-countdown-title">Fieldwork 2.0 keynote</h3>
          <p className="s-progress-countdown-meta">
            {base === null
              ? "\u00a0"
              : `${keynoteMeta.format(new Date(base))} · 10:00 AM PT · Streamed online`}
          </p>
        </div>
        <div className="s-progress-countdown-hero">
          {target !== null && (
            <Countdown
              target={target}
              label="Keynote starts in"
              completeLabel="Live now"
              onComplete={() => setLive(true)}
            />
          )}
        </div>
        <ul className="s-progress-sessions">
          {keynoteSessions.map((session) => (
            <li key={session.title} className="s-progress-session">
              <span className="s-progress-session-title">{session.title}</span>
              {target !== null && (
                <Countdown
                  variant="compact"
                  target={target + session.offset}
                  label={`${session.title} starts in`}
                  completeLabel="Live"
                />
              )}
            </li>
          ))}
        </ul>
        <div className="s-progress-countdown-actions">
          <p className="s-progress-sr-only" aria-live="polite">
            {live ? "The keynote is live." : override !== null ? "Schedule moved ten seconds ahead" : ""}
          </p>
          {override === null ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setOverride(Date.now() + 10_500);
                setLive(false);
              }}
            >
              Skip to final 10 seconds
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setOverride(null);
                setLive(false);
              }}
            >
              Reset
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

/* Usage meter ------------------------------------------------------------ */

const usageSegments = [
  { id: "documents", label: "Documents", value: 4.2 },
  { id: "photos", label: "Photos", value: 5.1 },
  { id: "backups", label: "Backups", value: 3.1 },
];

const usageQueue = [
  { name: "Brand shoot RAWs", size: 2.4, to: "photos" },
  { name: "Nightly backup", size: 1.6, to: "backups" },
  { name: "Q3 supplier contracts", size: 0.9, to: "documents" },
  { name: "Launch film edit", size: 3.2, to: "photos" },
];

const usageMeterCode = `const [segments, setSegments] = React.useState(initialSegments);
const [next, setNext] = React.useState(0);
const [plan, setPlan] = React.useState("15");
const file = queue[next];

<UsageMeter label="Storage" limit={Number(plan)} unit="GB" segments={segments} />

<Button
  disabled={!file}
  onClick={() => {
    setSegments((previous) =>
      previous.map((segment) =>
        segment.id === file.to
          ? { ...segment, value: Math.round((segment.value + file.size) * 10) / 10 }
          : segment,
      ),
    );
    setNext(next + 1);
  }}
>
  Add files
</Button>

<SegmentedControl
  label="Plan"
  options={[
    { value: "15", label: "15 GB" },
    { value: "50", label: "50 GB" },
  ]}
  value={plan}
  onValueChange={setPlan}
/>`;

function UsageMeterDemo() {
  const [segments, setSegments] = React.useState(usageSegments);
  const [next, setNext] = React.useState(0);
  const [plan, setPlan] = React.useState("15");
  const [message, setMessage] = React.useState("");
  const file = usageQueue[next];
  const pristine = next === 0 && plan === "15";

  const addFiles = () => {
    if (!file) return;
    setSegments((previous) =>
      previous.map((segment) =>
        segment.id === file.to
          ? { ...segment, value: Math.round((segment.value + file.size) * 10) / 10 }
          : segment,
      ),
    );
    setNext(next + 1);
    const label = usageSegments.find((segment) => segment.id === file.to)?.label ?? "the workspace";
    setMessage(
      `Added ${file.name}, ${file.size} GB, to ${label}.${next + 1 === usageQueue.length ? " Queue empty." : ""}`,
    );
  };

  const reset = () => {
    if (pristine) return;
    setSegments(usageSegments);
    setNext(0);
    setPlan("15");
    setMessage("Back to this morning, on the 15 GB plan.");
  };

  return (
    <div className="s-progress-canvas">
      <section className="s-progress-usage-card">
        <UsageMeter label="Storage" limit={Number(plan)} unit="GB" segments={segments} />
        <div className="s-progress-usage-controls">
          <div className="s-progress-usage-actions">
            <button
              type="button"
              className="s-progress-usage-btn s-progress-usage-primary"
              onClick={addFiles}
              aria-disabled={!file || undefined}
            >
              <Upload size={16} strokeWidth={1.75} aria-hidden="true" />
              Add files
            </button>
            <button
              type="button"
              className="s-progress-usage-btn"
              onClick={reset}
              aria-disabled={pristine || undefined}
            >
              <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
              Reset
            </button>
          </div>
          <SegmentedControl
            label="Plan"
            options={[
              { value: "15", label: "15 GB" },
              { value: "50", label: "50 GB" },
            ]}
            value={plan}
            onValueChange={(value) => {
              setPlan(value);
              setMessage(value === "50" ? "Switched to the 50 GB plan." : "Back on the 15 GB plan.");
            }}
          />
        </div>
        <p className="s-progress-sr-only" aria-live="polite">
          {message}
        </p>
      </section>
    </div>
  );
}

/* Onboarding checklist --------------------------------------------------- */

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const onboardingCode = `const [run, setRun] = React.useState(0);
const github = React.useRef(0);

const steps = [
  { id: "workspace", title: "Create your workspace", description: "Northwind Studio is ready." },
  {
    id: "invite",
    title: "Invite your team",
    description: "Priya and Jonas are waiting.",
    actionLabel: "Send invites",
    onAction: () => wait(850),
  },
  {
    id: "github",
    title: "Connect GitHub",
    description: "Link the northwind/web repo.",
    actionLabel: "Connect GitHub",
    onAction: async () => {
      await wait(900);
      github.current += 1;
      if (github.current === 1) throw new Error("GitHub didn’t respond.");
    },
  },
  {
    id: "security",
    title: "Turn on two-factor sign-in",
    description: "Protect admin access.",
    actionLabel: "Turn on",
    onAction: () => wait(750),
  },
];

<OnboardingChecklist
  key={run}
  title="Set up Northwind"
  doneTitle="Northwind is ready"
  defaultCompleted={["workspace"]}
  steps={steps}
/>

<Button
  variant="ghost"
  size="sm"
  onClick={() => {
    github.current = 0;
    setRun((value) => value + 1);
  }}
>
  Reset demo
</Button>`;

function OnboardingDemo() {
  const [run, setRun] = React.useState(0);
  const github = React.useRef(0);

  const steps: OnboardingStep[] = [
    {
      id: "workspace",
      title: "Create your workspace",
      description: "Northwind Studio is ready.",
    },
    {
      id: "invite",
      title: "Invite your team",
      description: "Priya and Jonas are waiting.",
      actionLabel: "Send invites",
      onAction: () => wait(850),
    },
    {
      id: "github",
      title: "Connect GitHub",
      description: "Link the northwind/web repo.",
      actionLabel: "Connect GitHub",
      onAction: async () => {
        await wait(900);
        github.current += 1;
        if (github.current === 1) throw new Error("GitHub didn’t respond.");
      },
    },
    {
      id: "security",
      title: "Turn on two-factor sign-in",
      description: "Protect admin access.",
      actionLabel: "Turn on",
      onAction: () => wait(750),
    },
  ];

  const reset = () => {
    github.current = 0;
    setRun((value) => value + 1);
  };

  return (
    <div className="s-progress-canvas">
      <div className="s-progress-onboarding-demo">
        <OnboardingChecklist
          key={run}
          title="Set up Northwind"
          doneTitle="Northwind is ready"
          defaultCompleted={["workspace"]}
          steps={steps}
        />
        <div className="s-progress-onboarding-footer">
          <button type="button" className="s-progress-onboarding-reset" onClick={reset}>
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            Reset demo
          </button>
        </div>
      </div>
    </div>
  );
}

/* Registry --------------------------------------------------------------- */

export const progressExamples: Record<string, Example[]> = {
  progress: [
    {
      title: "预览",
      node: <ProgressDemo />,
      code: progressCode,
      block: true,
    },
  ],

  skeleton: [
    {
      title: "预览",
      node: <SkeletonDemo />,
      code: skeletonCode,
      block: true,
    },
  ],

  stepper: [
    {
      title: "预览",
      node: <StepperDemo />,
      code: stepperCode,
      block: true,
    },
  ],

  countdown: [
    {
      title: "预览",
      node: <CountdownDemo />,
      code: countdownCode,
      block: true,
    },
  ],

  "usage-meter": [
    {
      title: "预览",
      node: <UsageMeterDemo />,
      code: usageMeterCode,
      block: true,
    },
  ],

  "onboarding-checklist": [
    {
      title: "预览",
      node: <OnboardingDemo />,
      code: onboardingCode,
      block: true,
    },
  ],
};