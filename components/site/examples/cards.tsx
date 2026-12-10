"use client";

import * as React from "react";
import { Check, FolderCheck, Inbox, Pause, Play, Search, Star } from "lucide-react";
import { useInView } from "motion/react";

import { Button } from "@/registry/uiora/button/button";
import { Card } from "@/registry/uiora/card/card";
import { EmptyState } from "@/registry/uiora/empty-state/empty-state";
import { MetricCard } from "@/registry/uiora/metric-card/metric-card";
import { MetricTicker } from "@/registry/uiora/metric-ticker/metric-ticker";
import type { TickerMetric } from "@/registry/uiora/metric-ticker/metric-ticker";
import { SegmentedControl } from "@/registry/uiora/segmented-control/segmented-control";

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

/** 面板里的折线先有一段起伏，打开时不是一条直线。 */
function series(base: number, swing: number, seed: number) {
  return Array.from({ length: 24 }, (_, index) => {
    const wave =
      Math.sin((index + seed) * 0.9) * swing +
      Math.cos((index + seed) * 0.55) * swing * 0.4;
    return base + wave;
  });
}

const tickerMetrics: TickerMetric[] = [
  {
    id: "mrr",
    label: "MRR",
    value: 84210,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
    delta: "percent",
    history: series(84210, 320, 1),
  },
  {
    id: "active",
    label: "Active now",
    value: 1284,
    delta: "percent",
    history: series(1284, 46, 2),
  },
  {
    id: "trial",
    label: "Trial conversion",
    value: 0.184,
    format: { style: "percent", maximumFractionDigits: 1 },
    delta: "percent",
    history: series(0.184, 0.006, 3),
  },
  {
    id: "p95",
    label: "API p95",
    value: 212,
    format: { style: "unit", unit: "millisecond", unitDisplay: "short" },
    delta: "absolute",
    positive: "down",
    history: series(212, 9, 4),
  },
  {
    id: "orders",
    label: "Orders per minute",
    value: 342,
    delta: "percent",
    history: series(342, 14, 5),
  },
  {
    id: "errors",
    label: "Error rate",
    value: 0.0031,
    format: { style: "percent", maximumFractionDigits: 2 },
    delta: "absolute",
    positive: "down",
    history: series(0.0031, 0.0002, 6),
  },
  {
    id: "churn",
    label: "Logo churn",
    value: 0.0184,
    format: { style: "percent", maximumFractionDigits: 2 },
    delta: "percent",
    positive: "down",
    history: series(0.0184, 0.0006, 7),
  },
];

/** 每次更新只做小幅漂移，数值既有变化，又不会在观众眼前跳飞。 */
function nextValue(value: number, format?: Intl.NumberFormatOptions) {
  const next = value * (1 + (Math.random() - 0.48) * 0.03);
  if (format?.style === "unit") return Math.round(next);
  if (format?.style === "percent") return Number(next.toFixed(4));
  return Math.round(next);
}

const metricTickerCode = `const [metrics, setMetrics] = React.useState(tickerMetrics);
const [paused, setPaused] = React.useState(false);

React.useEffect(() => {
  if (paused) return;
  const timer = window.setInterval(() => {
    setMetrics((current) =>
      current.map((metric) => {
        const next = nextValue(metric.value, metric.format);
        return {
          ...metric,
          value: next,
          history: [...(metric.history ?? []), next].slice(-24),
        };
      }),
    );
  }, 2400);
  return () => window.clearInterval(timer);
}, [paused]);

<Button
  variant="secondary"
  size="sm"
  onClick={() => setPaused(!paused)}
>
  {paused ? <Play width={16} height={16} /> : <Pause width={16} height={16} />}
  {paused ? "Resume stream" : "Pause stream"}
</Button>

<MetricTicker label="Product health metrics" metrics={metrics} />`;

function MetricTickerDemo() {
  const [metrics, setMetrics] = React.useState<TickerMetric[]>(tickerMetrics);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setMetrics((current) =>
        current.map((metric) => {
          const next = nextValue(metric.value, metric.format);
          return {
            ...metric,
            value: next,
            history: [...(metric.history ?? []), next].slice(-24),
          };
        }),
      );
    }, 2400);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div className="s-cards-ticker-demo">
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