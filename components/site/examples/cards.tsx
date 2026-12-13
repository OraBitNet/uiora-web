"use client";

import * as React from "react";
import { Check, FolderCheck, Inbox, Pause, Play, Search, Star } from "lucide-react";
import { useInView } from "motion/react";

import { Button } from "@/components/uiora/button/button";
import { Card } from "@/components/uiora/card/card";
import { EmptyState } from "@/components/uiora/empty-state/empty-state";
import { MetricCard } from "@/components/uiora/metric-card/metric-card";
import { MetricTicker } from "@/components/uiora/metric-ticker/metric-ticker";
import type { TickerMetric } from "@/components/uiora/metric-ticker/metric-ticker";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";

import type { Example } from "./types";

/* Card ------------------------------------------------------------------ */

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

function CardDemo() {
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="s-cards-canvas">
      <Card
        className="s-cards-demo"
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
            <p>
              Book the lounge for a quiet hour between meetings. The ottoman holds a tray
              for two, and the window seat catches the afternoon light.
            </p>
            <dl className="s-cards-facts">
              <div>
                <dt>Floor</dt>
                <dd>Ground level</dd>
              </div>
              <div>
                <dt>Seats</dt>
                <dd>12</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>07:00 – 23:00</dd>
              </div>
            </dl>
          </div>
        }
      />
    </div>
  );
}

/* Metric card ------------------------------------------------------------ */

const metricRanges: Record<string, { context: string; value: number; change: string }> = {
  "7d": { context: "Compared with the last 7 days", value: 2486, change: "+18.4%" },
  "30d": { context: "Compared with the last 30 days", value: 10248, change: "+24.6%" },
  "90d": { context: "Compared with the last 90 days", value: 27412, change: "+41.2%" },
};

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

function MetricCardDemo() {
  const [range, setRange] = React.useState("7d");
  const set = metricRanges[range];

  return (
    <div className="s-cards-metric">
      <div className="s-cards-metric-card">
        <MetricCard
          label="Weekly active users"
          value={set.value}
          change={set.change}
          context={set.context}
        />
      </div>
      <SegmentedControl
        label="Metric range"
        options={[
          { value: "7d", label: "7D" },
          { value: "30d", label: "30D" },
          { value: "90d", label: "90D" },
        ]}
        value={range}
        onValueChange={setRange}
      />
    </div>
  );
}

/* Empty state ------------------------------------------------------------ */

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

function EmptyStateDemo() {
  const [created, setCreated] = React.useState(false);

  return (
    <div className="s-cards-canvas">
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
      />
    </div>
  );
}

const emptyStates = [
  {
    value: "saved",
    label: "Saved",
    icon: <Star width={24} height={24} strokeWidth={1.75} />,
    title: "No saved views",
    description: "Create a view to keep your favorite filters close at hand.",
    actionLabel: "Create view",
    done: {
      icon: <FolderCheck width={24} height={24} strokeWidth={1.75} />,
      title: "View created",
      description: "Launch review is saved with your current filters.",
    },
  },
  {
    value: "results",
    label: "Results",
    icon: <Search width={24} height={24} strokeWidth={1.75} />,
    title: "No matching records",
    description: "Try a different search or clear the current filters.",
    actionLabel: "Clear filters",
    done: {
      icon: <Search width={24} height={24} strokeWidth={1.75} />,
      title: "Filters cleared",
      description: "Every record in the workspace is showing again.",
    },
  },
  {
    value: "inbox",
    label: "Inbox",
    icon: <Inbox width={24} height={24} strokeWidth={1.75} />,
    title: "You are all caught up",
    description: "New mentions and review requests will appear here.",
    actionLabel: undefined,
    done: undefined,
  },
];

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

function EmptyStateSwapDemo() {
  const [state, setState] = React.useState("saved");
  const [done, setDone] = React.useState(false);
  const current = emptyStates.find((item) => item.value === state) ?? emptyStates[0];
  const resolved = done ? current.done : undefined;

  const select = (next: string) => {
    setState(next);
    setDone(false);
  };

  return (
    <div className="s-cards-empty-stage">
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
      />
    </div>
  );
}

/* Metric ticker ---------------------------------------------------------- */

interface StreamMetric extends TickerMetric {
  start: number;
  step: number;
  drift: number;
  min: number;
  max: number;
  round: number;
}

/** 指标各自的游走范围：小步移动并四舍五入，读数变化平滑，不会整排一起跳。 */
const streamMetrics: StreamMetric[] = [
  {
    id: "mrr",
    label: "MRR",
    value: 84210,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
    delta: "percent",
    caption: "Last 24 updates, today",
    start: 84210,
    step: 420,
    drift: 0.35,
    min: 80000,
    max: 96000,
    round: 10,
  },
  {
    id: "active",
    label: "Active now",
    value: 1284,
    delta: "percent",
    caption: "Signed in users, last 24 updates",
    start: 1284,
    step: 38,
    drift: 0.1,
    min: 1050,
    max: 1600,
    round: 1,
  },
  {
    id: "trial",
    label: "Trial conversion",
    value: 0.184,
    format: { style: "percent", maximumFractionDigits: 1 },
    delta: "absolute",
    caption: "Rolling 7 days",
    start: 0.184,
    step: 0.004,
    drift: 0.05,
    min: 0.15,
    max: 0.22,
    round: 0.001,
  },
  {
    id: "p95",
    label: "API p95",
    value: 212,
    format: { style: "unit", unit: "millisecond", unitDisplay: "short" },
    delta: "absolute",
    positive: "down",
    caption: "p95 across regions",
    start: 212,
    step: 9,
    drift: 0,
    min: 168,
    max: 260,
    round: 1,
  },
  {
    id: "orders",
    label: "Orders per minute",
    value: 342,
    delta: "percent",
    caption: "Checkout, all stores",
    start: 342,
    step: 16,
    drift: 0.15,
    min: 280,
    max: 420,
    round: 1,
  },
  {
    id: "errors",
    label: "Error rate",
    value: 0.0031,
    format: { style: "percent", maximumFractionDigits: 2 },
    delta: "absolute",
    positive: "down",
    caption: "5xx responses",
    start: 0.0031,
    step: 0.0004,
    drift: -0.05,
    min: 0.0012,
    max: 0.0068,
    round: 0.0001,
  },
  {
    id: "churn",
    label: "Logo churn",
    value: 0.0184,
    format: { style: "percent", maximumFractionDigits: 2 },
    delta: "percent",
    positive: "down",
    caption: "Trailing 30 days",
    start: 0.0184,
    step: 0.0006,
    drift: -0.02,
    min: 0.012,
    max: 0.026,
    round: 0.0001,
  },
];

/** 固定种子的线性同余发生器，每次加载都得到同一段历史。 */
function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (1664525 * state + 0x3c6ef35f) % 0x100000000;
    return state / 0x100000000;
  };
}

/** 朝 drift 方向偏置的小步游走，限制在指标范围内并按自身精度取整。 */
function walk(
  metric: StreamMetric,
  current: number,
  drift: number,
  next: () => number,
) {
  const raw = current + (next() - 0.5 + 0.5 * drift) * 2 * metric.step;
  const clamped = Math.min(Math.max(raw, metric.min), metric.max);
  return Number((Math.round(clamped / metric.round) * metric.round).toFixed(6));
}

/** 24 点初始历史：从当前值反向走 23 步，趋势天然延续。 */
function initialMetrics(): TickerMetric[] {
  const next = seededRandom(11);
  return streamMetrics.map((metric) => {
    let current = metric.start;
    const history = [current];
    for (let index = 0; index < 23; index += 1) {
      current = walk(metric, current, -metric.drift, next);
      history.unshift(current);
    }
    return {
      id: metric.id,
      label: metric.label,
      value: history[history.length - 1],
      format: metric.format,
      delta: metric.delta,
      positive: metric.positive,
      caption: metric.caption,
      history,
    };
  });
}

const tickerMetrics = initialMetrics();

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

function MetricTickerDemo() {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });
  const [metrics, setMetrics] = React.useState<TickerMetric[]>(tickerMetrics);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused || !inView) return;
    const next = seededRandom(29);
    let timer = 0;
    const tick = () => {
      timer = window.setTimeout(tick, 900 + 700 * next());
      if (document.hidden) return;
      setMetrics((current) => {
        // 每轮只挑 1–3 个指标小步更新，其余保持不动。
        const count = 1 + Math.floor(3 * next());
        const chosen = new Set<number>();
        while (chosen.size < count) {
          chosen.add(Math.floor(current.length * next()));
        }
        return current.map((metric, index) => {
          if (!chosen.has(index)) return metric;
          const value = walk(streamMetrics[index], metric.value, streamMetrics[index].drift, next);
          return {
            ...metric,
            value,
            history: [...(metric.history ?? [metric.value]), value].slice(-24),
          };
        });
      });
    };
    timer = window.setTimeout(tick, 700);
    return () => window.clearTimeout(timer);
  }, [paused, inView]);

  return (
    <div ref={stageRef} className="s-cards-ticker-demo">
      <div className="s-cards-ticker-bar">
        <p className="s-cards-ticker-heading">Product health</p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play width={16} height={16} /> : <Pause width={16} height={16} />}
          {paused ? "Resume stream" : "Pause stream"}
        </Button>
      </div>
      <MetricTicker label="Product health metrics" metrics={metrics} />
    </div>
  );
}

const metricTickerNarrowCode = `<div className="s-cards-ticker-narrow">
  <MetricTicker
    label="Product health metrics"
    metrics={tickerMetrics.slice(0, 4)}
    overflow="marquee"
  />
</div>`;

function MetricTickerNarrowDemo() {
  return (
    <div className="s-cards-ticker-narrow">
      <MetricTicker
        label="Product health metrics"
        metrics={tickerMetrics.slice(0, 4)}
        overflow="marquee"
      />
    </div>
  );
}

export const cardsExamples: Record<string, Example[]> = {
  card: [{ title: "空间卡片", code: cardCode, node: <CardDemo />, block: true }],
  "metric-card": [
    { title: "关键指标", code: metricCardCode, node: <MetricCardDemo />, block: true },
  ],
  "empty-state": [
    { title: "空列表", code: emptyStateCode, node: <EmptyStateDemo /> },
    { title: "内容切换", code: emptyStateSwapCode, node: <EmptyStateSwapDemo /> },
  ],
  "metric-ticker": [
    { title: "产品健康", code: metricTickerCode, node: <MetricTickerDemo />, block: true },
    { title: "窄容器", code: metricTickerNarrowCode, node: <MetricTickerNarrowDemo /> },
  ],
};