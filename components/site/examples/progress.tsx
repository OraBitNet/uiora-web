import demos from "@/content/generated/examples.json";
import type { Example } from "./types";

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
    <img className="s-avatar" src="/avatars/jasmine.svg" alt="" />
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

export const progressExamples: Record<string, Example[]> = {
  progress: [
    {
      title: "预览",
      demo: "WorkspaceProgress",
      code: progressCode,
      block: true,
    },
  ],

  skeleton: [
    {
      title: "预览",
      demo: "ProjectSkeleton",
      code: skeletonCode,
      block: true,
    },
  ],

  stepper: [
    {
      title: "预览",
      demo: "WorkspaceSetup",
      code: stepperCode,
      block: true,
    },
  ],

  countdown: [
    {
      title: "预览",
      demo: "KeynoteCountdown",
      code: countdownCode,
      block: true,
    },
  ],

  "usage-meter": [
    {
      title: "预览",
      demo: "StorageUsage",
      code: usageMeterCode,
      block: true,
    },
  ],

  "onboarding-checklist": [
    {
      title: "预览",
      demo: "NorthwindSetup",
      code: onboardingCode,
      block: true,
    },
  ],
  "dot-matrix-loader": [
    {
      title: "点阵加载器状态",
      demo: "DotMatrixGallery",
      canvas: true,
      code: demos.items["dot-matrix-loader"].DotMatrixGallery,
    },
  ],
};
