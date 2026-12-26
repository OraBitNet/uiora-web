import demos from "@/content/generated/examples.json";
import type { Example } from "./types";

const cardCode = `const [saved, setSaved] = React.useState(false);

<Card
  title="Lobby lounge"
  description="A deep armchair and ottoman against dark green walls, lit by one window."
  media={
    <img
      className="s-cards-photo"
      src="/media/photos/terracotta-waves.jpg"
      alt="Warm textured walls in a quiet lounge"
    />
  }
  avatar={<img src="/media/people/sofia-ramirez.svg" alt="" />}
  meta="Sofia Ramirez"
  status="Updated 2 hours ago"
  action={
    <Button
      size="sm"
      variant={saved ? "secondary" : "primary"}
      aria-pressed={saved}
      onClick={() => setSaved(!saved)}
    >
      {saved ? (
        <>
          <Check width={16} height={16} strokeWidth={1.75} />
          Saved
        </>
      ) : (
        "Save"
      )}
    </Button>
  }
  details={
    <div className="s-cards-details">
      <p>Book the lounge for a quiet hour between meetings. The ottoman holds a tray for two, and the window seat catches the afternoon light.</p>
      <dl className="s-cards-facts">
        <div><dt>Floor</dt><dd>Ground level</dd></div>
        <div><dt>Seats</dt><dd>12</dd></div>
        <div><dt>Hours</dt><dd>07:00 – 23:00</dd></div>
      </dl>
    </div>
  }
/>`;

const metricCardCode = `const [range, setRange] = React.useState("7d");
const set = metricRanges[range];

<MetricCard
  label="Weekly active users"
  value={set.value}
  change={set.change}
  context={set.context}
/>

<SegmentedControl
  label="Metric range"
  options={[
    { value: "7d", label: "7D" },
    { value: "30d", label: "30D" },
    { value: "90d", label: "90D" },
  ]}
  value={range}
  onValueChange={setRange}
/>`;

const emptyStateCode = `const [created, setCreated] = React.useState(false);

<EmptyState
  label="Saved views"
  icon={created ? <FolderCheck width={24} height={24} strokeWidth={1.75} /> : undefined}
  title={created ? "View created" : "No saved views"}
  description={
    created
      ? "Launch review is saved with your current filters."
      : "Create a view to keep your favorite filters close at hand."
  }
  action={
    created ? (
      <Button size="sm" variant="secondary" onClick={() => setCreated(false)}>
        Undo
      </Button>
    ) : (
      <Button size="sm" onClick={() => setCreated(true)}>
        Create view
      </Button>
    )
  }
/>`;

const emptyStateSwapCode = `const [state, setState] = React.useState("saved");
const [done, setDone] = React.useState(false);
const current = emptyStates.find((item) => item.value === state);
const resolved = done ? current.done : undefined;

const select = (next: string) => {
  setState(next);
  setDone(false);
};

<SegmentedControl
  label="State"
  options={emptyStates.map(({ value, label }) => ({ value, label }))}
  value={state}
  onValueChange={select}
/>

<EmptyState
  label="Saved views"
  icon={resolved ? resolved.icon : current.icon}
  title={resolved ? resolved.title : current.title}
  description={resolved ? resolved.description : current.description}
  action={
    resolved ? (
      <Button size="sm" variant="secondary" onClick={() => setDone(false)}>
        Undo
      </Button>
    ) : current.actionLabel ? (
      <Button size="sm" onClick={() => setDone(true)}>
        {current.actionLabel}
      </Button>
    ) : undefined
  }
/>`;

const metricTickerCode = `const [metrics, setMetrics] = React.useState(tickerMetrics);
const [paused, setPaused] = React.useState(false);
const stageRef = React.useRef(null);
const inView = useInView(stageRef, { amount: 0.2 });

React.useEffect(() => {
  if (paused || !inView) return;
  const next = seededRandom(29);
  let timer;

  const tick = () => {
    timer = window.setTimeout(tick, 900 + 700 * next());
    if (document.hidden) return;
    setMetrics((current) => {
      // 每轮只挑 1–3 个指标小步更新，其余保持不动。
      const count = 1 + Math.floor(3 * next());
      const chosen = new Set();
      while (chosen.size < count) {
        chosen.add(Math.floor(current.length * next()));
      }
      return current.map((metric, index) => {
        if (!chosen.has(index)) return metric;
        const definition = streamMetrics[index];
        const value = walk(definition, metric.value, definition.drift, next);
        return {
          ...metric,
          value,
          history: [...(metric.history ?? []), value].slice(-24),
        };
      });
    });
  };

  timer = window.setTimeout(tick, 700);
  return () => window.clearTimeout(timer);
}, [paused, inView]);

<Button
  variant="secondary"
  size="sm"
  onClick={() => setPaused(!paused)}
>
  {paused ? <Play width={16} height={16} /> : <Pause width={16} height={16} />}
  {paused ? "Resume stream" : "Pause stream"}
</Button>

<div ref={stageRef}>
  <MetricTicker label="Product health metrics" metrics={metrics} />
</div>`;

const metricTickerNarrowCode = `<div className="s-cards-ticker-narrow">
  <MetricTicker
    label="Product health metrics"
    metrics={tickerMetrics.slice(0, 4)}
    overflow="marquee"
  />
</div>`;

const spotlightCardCode = `<div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
  <SpotlightCard tone="accent">
    <span style={{ color: "var(--text-secondary)", fontSize: "var(--text-xs)" }}>Case study</span>
    <h3 style={{ margin: "8px 0" }}>A calmer workspace for Northwind</h3>
    <p style={{ margin: 0 }}>How a distributed team replaced twelve tools with one shared surface.</p>
  </SpotlightCard>
  <SpotlightCard tone="neutral">
    <span style={{ color: "var(--text-secondary)", fontSize: "var(--text-xs)" }}>Release</span>
    <h3 style={{ margin: "8px 0" }}>Spring collection</h3>
    <p style={{ margin: 0 }}>A focused set of surfaces for teams that want the details to feel considered.</p>
  </SpotlightCard>
</div>`;

export const cardsExamples: Record<string, Example[]> = {
  card: [
    { title: "空间卡片", code: cardCode, demo: "LobbyLoungeCard", block: true },
  ],
  "spotlight-card": [
    { title: "跟随指针的高光", code: spotlightCardCode, demo: "Default" },
  ],
  "metric-card": [
    { title: "关键指标", code: metricCardCode, demo: "WeeklyActiveUsers", block: true },
  ],
  "empty-state": [
    { title: "空列表", code: emptyStateCode, demo: "SavedViewsEmpty" },
    { title: "内容切换", code: emptyStateSwapCode, demo: "EmptyStateSwap" },
  ],
  "metric-ticker": [
    { title: "产品健康", code: metricTickerCode, demo: "ProductHealth", block: true },
    { title: "窄容器", code: metricTickerNarrowCode, demo: "ProductHealthNarrow" },
  ],
  "holo-card": [
    {
      title: "全息会员卡",
      demo: "MemberCard",
      canvas: true,
      code: demos.items["holo-card"].MemberCard,
    },
  ],
};
