"use client";

import { ArrowRight, Minus, Plus } from "lucide-react";
import * as React from "react";

import { AnimatedCounter } from "@/components/uiora/animated-counter/animated-counter";
import {
  ActivityHeatmap,
  type ActivityDay,
} from "@/components/uiora/activity-heatmap/activity-heatmap";
import { BarChart, type BarChartDatum } from "@/components/uiora/bar-chart/bar-chart";
import { Button } from "@/components/uiora/button/button";
import {
  BrushChart,
  type BrushChartAnnotation,
  type BrushChartDatum,
} from "@/components/uiora/brush-chart/brush-chart";
import {
  DonutChart,
  type DonutChartDatum,
} from "@/components/uiora/donut-chart/donut-chart";
import {
  LineChart,
  type LineChartDatum,
  type LineChartSeries,
} from "@/components/uiora/line-chart/line-chart";
import { Gauge } from "@/components/uiora/gauge/gauge";
import {
  Ridgeline,
  type RidgelineSeries,
} from "@/components/uiora/ridgeline/ridgeline";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";
import { SlopeChart, type SlopeItem } from "@/components/uiora/slope-chart/slope-chart";
import { Sparkline } from "@/components/uiora/sparkline/sparkline";
import { SplitBar, type SplitSegment } from "@/components/uiora/split-bar/split-bar";
import {
  Streamgraph,
  type StreamgraphDatum,
  type StreamgraphSeries,
} from "@/components/uiora/streamgraph/streamgraph";
import {
  Treemap,
  type TreemapNode,
} from "@/components/uiora/treemap/treemap";
import {
  WaffleChart,
  type WaffleCategory,
} from "@/components/uiora/waffle-chart/waffle-chart";

import type { Example } from "./types";

/* 演示数据与 Arc 画布完全一致：日期、公式、文案都按原样复刻，
   不使用 Date.now() 与 Math.random()，服务端与客户端拿到同一份结果。 */

const DAY = 864e5;

const dateFormat = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options });

const weekdayMonthDay = dateFormat({
  weekday: "short",
  month: "short",
  day: "numeric",
});
const weekdayNarrow = dateFormat({ weekday: "narrow" });
const monthDay = dateFormat({ month: "short", day: "numeric" });

/* 折线图 ------------------------------------------------------------------ */

const lineBase = Date.UTC(2026, 8, 21);

function lineValue(daysAgo: number, previous: boolean) {
  const weekend = [0, 6].includes(
    new Date(lineBase - DAY * daysAgo).getUTCDay(),
  )
    ? 0.62
    : 1;
  const holiday =
    previous || daysAgo !== 12
      ? previous || daysAgo !== 11
        ? 1
        : 1.45
      : 2.1;
  const jitter =
    1 +
    0.16 *
      ((43758.5453 * Math.sin(12.9898 * (daysAgo + 400 * Number(previous)))) %
        1);
  return Math.round(
    (previous ? 212 - 0.35 * daysAgo : 248 - 0.7 * daysAgo) *
      weekend *
      holiday *
      jitter,
  );
}

function buildLineDays(count: number): LineChartDatum[] {
  return Array.from({ length: count }, (_, index) => {
    const daysAgo = count - 1 - index;
    const date = new Date(lineBase - DAY * daysAgo);
    const showAxis =
      count <= 7 ||
      (count <= 30
        ? date.getUTCDay() === 1
        : date.getUTCDate() === 1 || date.getUTCDate() === 15);
    return {
      key: date.toISOString().slice(0, 10),
      label: daysAgo === 0 ? "Today, Sep 21" : weekdayMonthDay.format(date),
      axisLabel: showAxis ? monthDay.format(date) : undefined,
      values: {
        current: lineValue(daysAgo, false),
        previous: lineValue(daysAgo, true),
      },
    };
  });
}

const lineRanges: Record<string, LineChartDatum[]> = {
  "7d": buildLineDays(7),
  "30d": buildLineDays(30),
  "90d": buildLineDays(90),
};

const lineRangeOptions = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
];

const lineSeries: LineChartSeries[] = [
  { key: "current", label: "This period" },
  { key: "previous", label: "Previous period", dashed: true },
];

const lineTotal = (data: LineChartDatum[], key: string) =>
  data.reduce((total, datum) => total + (datum.values[key] ?? 0), 0);

const lineChartCode = `<section className="s-demo-card" aria-labelledby={labelId}>
  <div className="s-demo-top">
    <h3 id={labelId} className="s-demo-title">
      Trial signups
    </h3>
    <SegmentedControl
      label="Range"
      options={lineRangeOptions}
      value={range}
      onValueChange={(next) => {
        setRange(next);
        setShown(next);
      }}
    />
  </div>
  <div className="s-demo-readout">
    <AnimatedCounter value={total} label="Total signups" />
    <p className="s-demo-note">{note}</p>
  </div>
  <LineChart
    data={lineRanges[shown]}
    series={lineSeries}
    label="Trial signups"
    loading={range !== shown}
  />
</section>`;

function LineChartDemo() {
  const labelId = React.useId();
  const [range, setRange] = React.useState("30d");
  const [shown, setShown] = React.useState("30d");
  const [active, setActive] = React.useState<LineChartDatum | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  const data = lineRanges[shown];
  const current = lineTotal(data, "current");
  const previous = lineTotal(data, "previous");
  const change = (current - previous) / previous;
  const total = active ? (active.values.current ?? 0) : current;
  const note = active
    ? `${active.values.previous ?? 0} in the previous period`
    : `${change >= 0 ? "+" : "−"}${Math.abs(change * 100).toFixed(1)}% vs previous ${data.length} days`;

  return (
    <section className="s-demo-card" aria-labelledby={labelId}>
      <div className="s-demo-top">
        <h3 id={labelId} className="s-demo-title">
          Trial signups
        </h3>
        <SegmentedControl
          label="Range"
          options={lineRangeOptions}
          value={range}
          onValueChange={(next) => {
            setRange(next);
            if (timer.current) {
              clearTimeout(timer.current);
            }
            timer.current = setTimeout(() => setShown(next), 480);
          }}
        />
      </div>
      <div className="s-demo-readout">
        <AnimatedCounter
          value={total}
          label={active ? active.label : "Total signups"}
        />
        <p className="s-demo-note" data-up={(!active && change >= 0) || undefined}>
          {note}
        </p>
      </div>
      <LineChart
        data={data}
        series={lineSeries}
        label="Trial signups"
        loading={range !== shown}
        onActiveChange={(_, datum) => setActive(datum)}
      />
    </section>
  );
}

/* 柱状图 ------------------------------------------------------------------ */

const barValues = [
  42, 38, 30, 22, 38, 33, 52, 34, 29, 34, 31, 12, 36, 118, 44, 48, 44, 38, 36,
  27, 64, 49, 31, 46, 58, 24, 41, 86, 67, 18,
];

const barStart = Date.UTC(2026, 7, 23);

const barDays: BarChartDatum[] = barValues.map((value, index) => {
  const date = new Date(barStart + DAY * index);
  const isToday = index === barValues.length - 1;
  return {
    key: date.toISOString().slice(0, 10),
    label: isToday ? "Today, Sep 21" : weekdayMonthDay.format(date),
    axisLabel: date.getUTCDay() === 1 ? monthDay.format(date) : undefined,
    value,
  };
});

const barWeek = barDays.slice(-7).map((datum) => ({
  ...datum,
  axisLabel: weekdayNarrow.format(new Date(`${datum.key}T00:00:00Z`)),
}));

const barRangeOptions = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

const barPeriods = {
  week: "Sep 15–21, 2026",
  month: "Aug 23 – Sep 21, 2026",
};

const barChartCode = `<section className="s-demo-card s-demo-card-bar" aria-labelledby={labelId}>
  <div className="s-demo-top">
    <h3 id={labelId} className="s-demo-title">
      Active minutes
    </h3>
    <SegmentedControl
      label="Range"
      options={barRangeOptions}
      value={range}
      onValueChange={setRange}
    />
  </div>
  <BarChart
    data={range === "week" ? barWeek : barDays}
    label="Active minutes"
    unit="min"
    period={barPeriods[range]}
  />
</section>`;

function BarChartDemo() {
  const labelId = React.useId();
  const [range, setRange] = React.useState<"week" | "month">("week");

  return (
    <section className="s-demo-card s-demo-card-bar" aria-labelledby={labelId}>
      <div className="s-demo-top">
        <h3 id={labelId} className="s-demo-title">
          Active minutes
        </h3>
        <SegmentedControl
          label="Range"
          options={barRangeOptions}
          value={range}
          onValueChange={(next) => setRange(next as "week" | "month")}
        />
      </div>
      <BarChart
        data={range === "week" ? barWeek : barDays}
        label="Active minutes"
        unit="min"
        period={barPeriods[range]}
      />
    </section>
  );
}

/* 迷你趋势线 -------------------------------------------------------------- */

const sparkLabels = (month: string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => `${month} ${from + index}`);

const sparkRanges = {
  "1W": {
    data: [2318, 2402, 2376, 2451, 2433, 2390, 2486],
    labels: sparkLabels("Sep", 15, 21),
  },
  "1M": {
    data: [
      2540, 2522, 2497, 2468, 2431, 2412, 2385, 2371, 2352, 2330, 2306, 2291,
      2284, 2302, 2279, 2268, 2295, 2311, 2287, 2304, 2336, 2329, 2297, 2318,
      2402, 2376, 2451, 2433, 2390, 2486,
    ],
    labels: [...sparkLabels("Aug", 23, 31), ...sparkLabels("Sep", 1, 21)],
  },
  "1Y": {
    data: [
      1612, 1688, 1654, 1731, 1802, 1869, 1948, 2012, 2098, 2187, 2301, 2486,
    ],
    labels: [
      "Oct 2025",
      "Nov 2025",
      "Dec 2025",
      "Jan 2026",
      "Feb 2026",
      "Mar 2026",
      "Apr 2026",
      "May 2026",
      "Jun 2026",
      "Jul 2026",
      "Aug 2026",
      "Sep 2026",
    ],
  },
};

const sparkRangeOptions = [
  { value: "1W", label: "1W" },
  { value: "1M", label: "1M" },
  { value: "1Y", label: "1Y" },
];

const sparklineCode = `<div className="s-demo-spark">
  <Sparkline
    data={range.data}
    labels={range.labels}
    label="Daily active users"
    value="2,486"
    change={change}
    tone={change < 0 ? "danger" : "success"}
    width={340}
    height={96}
  />
  <SegmentedControl
    label="Chart range"
    value={range}
    onValueChange={setRange}
    options={sparkRangeOptions}
  />
</div>`;

function SparklineDemo() {
  const [range, setRange] = React.useState<"1W" | "1M" | "1Y">("1W");
  const { data, labels } = sparkRanges[range];
  const change = ((data[data.length - 1] - data[0]) / data[0]) * 100;

  return (
    <div className="s-demo-spark">
      <Sparkline
        data={data}
        labels={labels}
        label="Daily active users"
        value="2,486"
        change={`${change < 0 ? "−" : "+"}${Math.abs(change).toFixed(1)}%`}
        tone={change < 0 ? "danger" : "success"}
        width={340}
        height={96}
      />
      <SegmentedControl
        label="Chart range"
        options={sparkRangeOptions}
        value={range}
        onValueChange={(next) => setRange(next as "1W" | "1M" | "1Y")}
      />
    </div>
  );
}

/* 仪表 -------------------------------------------------------------------- */

const gaugeThresholds = [
  { from: 0, tone: "danger" as const, label: "At risk" },
  { from: 40, tone: "warning" as const, label: "Needs attention" },
  { from: 70, tone: "success" as const, label: "Healthy" },
];

const gaugeCode = `<div className="s-demo-gauge">
  <Gauge
    value={value}
    label="Workspace health"
    detail={\`\${Math.round(value / 5)} of 20 checks passing\`}
    thresholds={gaugeThresholds}
  />
  <div className="s-demo-gauge-controls">
    <Button
      size="sm"
      variant="secondary"
      aria-label="Lower workspace health"
      disabled={value <= 0}
      onClick={() => setValue(value - 12)}
    >
      <Minus size={16} strokeWidth={1.75} />
    </Button>
    <Button
      size="sm"
      variant="secondary"
      aria-label="Raise workspace health"
      disabled={value >= 100}
      onClick={() => setValue(value + 12)}
    >
      <Plus size={16} strokeWidth={1.75} />
    </Button>
  </div>
</div>`;

function GaugeDemo() {
  const [value, setValue] = React.useState(72);
  const step = (delta: number) =>
    setValue((current) => Math.min(100, Math.max(0, current + delta)));

  return (
    <div className="s-demo-gauge">
      <Gauge
        value={value}
        label="Workspace health"
        detail={`${Math.round(value / 5)} of 20 checks passing`}
        thresholds={gaugeThresholds}
      />
      <div className="s-demo-gauge-controls">
        <Button
          size="sm"
          variant="secondary"
          aria-label="Lower workspace health"
          disabled={value <= 0}
          onClick={() => step(-12)}
        >
          <Minus size={16} strokeWidth={1.75} />
        </Button>
        <Button
          size="sm"
          variant="secondary"
          aria-label="Raise workspace health"
          disabled={value >= 100}
          onClick={() => step(12)}
        >
          <Plus size={16} strokeWidth={1.75} />
        </Button>
      </div>
    </div>
  );
}

/* 动画计数器 -------------------------------------------------------------- */

const animatedCounterCode = `<button
  type="button"
  className="s-demo-counter"
  onClick={() => setValue(value + 240)}
  aria-label="Increase total"
>
  <AnimatedCounter
    value={value}
    label="Total responses"
    prefix=""
    suffix=""
  />
  <span className="s-demo-counter-hint">
    Click to simulate new responses
    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
  </span>
</button>`;

function AnimatedCounterDemo() {
  const [value, setValue] = React.useState(12840);

  return (
    <button
      type="button"
      className="s-demo-counter"
      onClick={() => setValue((current) => current + 240)}
      aria-label="Increase total"
    >
      <AnimatedCounter
        value={value}
        label="Total responses"
        prefix=""
        suffix=""
      />
      <span className="s-demo-counter-hint">
        Click to simulate new responses{" "}
        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </button>
  );
}

/* 分段条 ------------------------------------------------------------------ */

const splitBarRanges: Record<"7d" | "30d" | "90d", SplitSegment[]> = {
  "7d": [
    { id: "organic", label: "Organic search", value: 41280 },
    { id: "direct", label: "Direct", value: 24630 },
    { id: "paid", label: "Paid search", value: 18940 },
    { id: "social", label: "Social", value: 9870 },
    { id: "referral", label: "Referral", value: 3120 },
    { id: "other", label: "Other", value: 1460 },
  ],
  "30d": [
    { id: "organic", label: "Organic search", value: 168420 },
    { id: "direct", label: "Direct", value: 88910 },
    { id: "paid", label: "Paid search", value: 97350 },
    { id: "social", label: "Social", value: 51240 },
    { id: "referral", label: "Referral", value: 9870 },
    { id: "other", label: "Other", value: 5310 },
  ],
  "90d": [
    { id: "organic", label: "Organic search", value: 462900 },
    { id: "direct", label: "Direct", value: 301450 },
    { id: "paid", label: "Paid search", value: 214880 },
    { id: "social", label: "Social", value: 93700 },
    { id: "referral", label: "Referral", value: 38260 },
    { id: "other", label: "Other", value: 12940 },
  ],
};

const splitBarRangeOptions = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
];

const splitBarCode = `<div className="s-chart-demo">
  <SegmentedControl
    label="Period"
    options={splitBarRangeOptions}
    value={range}
    onValueChange={setRange}
  />
  <SplitBar
    segments={splitBarRanges[range]}
    title="Traffic by source"
    description="Sessions on northwind.shop"
    unit="sessions"
    totalLabel="Total"
  />
</div>`;

function SplitBarDemo() {
  const [range, setRange] = React.useState<"7d" | "30d" | "90d">("7d");

  return (
    <div className="s-chart-demo">
      <SegmentedControl
        label="Period"
        options={splitBarRangeOptions}
        value={range}
        onValueChange={(next) => setRange(next as "7d" | "30d" | "90d")}
      />
      <SplitBar
        segments={splitBarRanges[range]}
        title="Traffic by source"
        description="Sessions on northwind.shop"
        unit="sessions"
        totalLabel="Total"
      />
    </div>
  );
}

/* 环形图 ------------------------------------------------------------------ */

const donutRanges: Record<
  "week" | "month" | "year",
  { period: string; data: DonutChartDatum[] }
> = {
  week: {
    period: "Sep 15–21, 2026",
    data: [
      { key: "search", label: "Search", value: 4210 },
      { key: "direct", label: "Direct", value: 2380 },
      { key: "newsletter", label: "Newsletter", value: 1940 },
      { key: "referrals", label: "Referrals", value: 1120 },
      { key: "social", label: "Social", value: 310 },
      { key: "podcasts", label: "Podcasts", value: 180 },
      { key: "partners", label: "Partners", value: 95 },
    ],
  },
  month: {
    period: "Aug 23 – Sep 21, 2026",
    data: [
      { key: "search", label: "Search", value: 16840 },
      { key: "direct", label: "Direct", value: 8120 },
      { key: "newsletter", label: "Newsletter", value: 5260 },
      { key: "referrals", label: "Referrals", value: 6430 },
      { key: "social", label: "Social", value: 2910 },
      { key: "podcasts", label: "Podcasts", value: 640 },
      { key: "partners", label: "Partners", value: 410 },
    ],
  },
  year: {
    period: "Oct 2025 – Sep 2026",
    data: [
      { key: "search", label: "Search", value: 168300 },
      { key: "direct", label: "Direct", value: 71900 },
      { key: "newsletter", label: "Newsletter", value: 38400 },
      { key: "referrals", label: "Referrals", value: 52700 },
      { key: "social", label: "Social", value: 41200 },
      { key: "podcasts", label: "Podcasts", value: 19600 },
      { key: "partners", label: "Partners", value: 6900 },
    ],
  },
};

const donutRangeOptions = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

const donutCompact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});
const donutFull = new Intl.NumberFormat("en-US");
const donutFormat = (value: number) =>
  value >= 1e5 ? donutCompact.format(value) : donutFull.format(value);

const donutChartCode = `<section className="s-demo-card s-demo-card-donut" aria-labelledby={labelId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={labelId} className="s-demo-title">
        Visits by source
      </h3>
      <p className="s-demo-period">{period}</p>
    </div>
    <SegmentedControl
      label="Period"
      options={donutRangeOptions}
      value={range}
      onValueChange={setRange}
    />
  </div>
  <DonutChart
    data={data}
    label={\`Visits by source, \${period}\`}
    totalLabel="Visits"
    formatValue={donutFormat}
  />
</section>`;

function DonutChartDemo() {
  const labelId = React.useId();
  const [range, setRange] = React.useState<"week" | "month" | "year">("month");
  const { period, data } = donutRanges[range];

  return (
    <section
      className="s-demo-card s-demo-card-donut"
      aria-labelledby={labelId}
    >
      <div className="s-demo-top">
        <div className="s-demo-heading">
          <h3 id={labelId} className="s-demo-title">
            Visits by source
          </h3>
          <p className="s-demo-period">{period}</p>
        </div>
        <SegmentedControl
          label="Period"
          options={donutRangeOptions}
          value={range}
          onValueChange={(next) =>
            setRange(next as "week" | "month" | "year")
          }
        />
      </div>
      <DonutChart
        data={data}
        label={`Visits by source, ${period}`}
        totalLabel="Visits"
        formatValue={donutFormat}
      />
    </section>
  );
}

/* 流图 -------------------------------------------------------------------- */

const streamBase = Date.UTC(2025, 8, 22);
const monthShort = dateFormat({ month: "short" });
const monthDayYear = dateFormat({
  month: "short",
  day: "numeric",
  year: "numeric",
});

const streamSeries: StreamgraphSeries[] = [
  { key: "bugs", label: "Bugs" },
  { key: "billing", label: "Billing" },
  { key: "integrations", label: "Integrations" },
  { key: "onboarding", label: "Onboarding" },
  { key: "access", label: "Account access" },
  { key: "requests", label: "Feature requests" },
];

const bell = (value: number, center: number, width: number) =>
  Math.exp(-(((value - center) / width) ** 2));

function streamJitter(week: number, series: number) {
  const raw = 43758.5453 * Math.sin(127.1 * (7 * week + series) + 311.7);
  return 1 + ((raw - Math.floor(raw) - 0.5) * 0.18);
}

function buildStreamWeeks(count: number): StreamgraphDatum[] {
  return Array.from({ length: count }, (_, index) => {
    const week = 52 - count + index;
    const date = new Date(streamBase + 6048e5 * week);
    const axisLabel =
      count <= 12
        ? index % 2 === 0
          ? monthDay.format(date)
          : undefined
        : date.getUTCDate() <= 7
          ? monthShort.format(date)
          : undefined;
    const envelope = 1 - 0.42 * bell(week, 13.5, 1.1);

    return {
      key: date.toISOString().slice(0, 10),
      label: `Week of ${monthDayYear.format(date)}`,
      axisLabel,
      values: {
        bugs: Math.round(
          (118 + 22 * Math.sin(week / 4.2) + 96 * bell(week, 39, 1.3)) *
            envelope *
            streamJitter(week, 1),
        ),
        billing: Math.round(
          (74 +
            150 * bell(week, 28.4, 1.6) +
            30 * bell(week, 41, 3)) *
            envelope *
            streamJitter(week, 2),
        ),
        integrations: Math.round(
          (34 +
            1.1 * week +
            70 * bell(week, 38.6, 2.2) * (week > 37 ? 1 : 0.3)) *
            envelope *
            streamJitter(week, 3),
        ),
        onboarding: Math.round(
          (52 + 120 * bell(week, 16.5, 2.4) + 18 * Math.sin(week / 6)) *
            envelope *
            streamJitter(week, 4),
        ),
        access: Math.round(
          (44 + 8 * Math.cos(week / 3)) * envelope * streamJitter(week, 5),
        ),
        requests: Math.round(
          (46 + 0.5 * week + 12 * Math.sin(week / 7.5 + 1)) *
            envelope *
            streamJitter(week, 6),
        ),
      },
    };
  });
}

const streamRanges = {
  "12w": buildStreamWeeks(12),
  "26w": buildStreamWeeks(26),
  "52w": buildStreamWeeks(52),
};

const streamRangeOptions = [
  { value: "12w", label: "3M" },
  { value: "26w", label: "6M" },
  { value: "52w", label: "1Y" },
];

const streamCountFormat = new Intl.NumberFormat("en-US");

const streamgraphCode = `<section className="s-demo-card s-demo-card-streamgraph" aria-labelledby={labelId}>
  <div className="s-demo-top s-demo-top-start">
    <div className="s-demo-heading">
      <h3 id={labelId} className="s-demo-title">
        Support tickets by topic
      </h3>
      <p className="s-demo-meta">{streamCountFormat.format(total)} tickets</p>
    </div>
    <SegmentedControl
      label="Range"
      options={streamRangeOptions}
      value={range}
      onValueChange={setRange}
    />
  </div>
  <Streamgraph
    data={streamRanges[range]}
    series={streamSeries}
    label="Support tickets by topic"
    unit="tickets"
    categoryLabel="Week"
  />
</section>`;

function StreamgraphDemo() {
  const labelId = React.useId();
  const [range, setRange] = React.useState<"12w" | "26w" | "52w">("52w");
  const data = streamRanges[range];
  const total = data.reduce(
    (sum, week) =>
      sum +
      Object.values(week.values).reduce<number>(
        (weekSum, value) => weekSum + (value ?? 0),
        0,
      ),
    0,
  );

  return (
    <section
      className="s-demo-card s-demo-card-streamgraph"
      aria-labelledby={labelId}
    >
      <div className="s-demo-top s-demo-top-start">
        <div className="s-demo-heading">
          <h3 id={labelId} className="s-demo-title">
            Support tickets by topic
          </h3>
          <p className="s-demo-meta">
            {streamCountFormat.format(total)} tickets
          </p>
        </div>
        <SegmentedControl
          label="Range"
          options={streamRangeOptions}
          value={range}
          onValueChange={(next) =>
            setRange(next as "12w" | "26w" | "52w")
          }
        />
      </div>
      <Streamgraph
        data={data}
        series={streamSeries}
        label="Support tickets by topic"
        unit="tickets"
        categoryLabel="Week"
      />
    </section>
  );
}

/* 区间刷选 ---------------------------------------------------------------- */

const brushStart = Date.UTC(2024, 8, 21);
const brushEnd = Date.UTC(2026, 8, 20);

const brushBell = (value: number, center: number, width: number) =>
  Math.exp(-(((value - center) / width) ** 2));
const brushDay = (year: number, month: number, date: number) =>
  Math.round((Date.UTC(year, month, date) - brushStart) / DAY);

const brushLaunch = brushDay(2025, 1, 11);
const brushOutage = brushDay(2025, 6, 8);
const brushPricing = brushDay(2025, 10, 3);
const brushV2 = brushDay(2026, 2, 24);
const brushKeynote = brushDay(2026, 5, 9);

const brushData: BrushChartDatum[] = Array.from(
  { length: Math.round((brushEnd - brushStart) / DAY) + 1 },
  (_, index) => {
    const date = brushStart + DAY * index;
    const weekday = new Date(date).getUTCDay();
    const jitter = 43758.5453 * Math.sin(91.7 * index + 17.3);
    const value = Math.round(
      (4200 +
        9.5 * index +
        (index > brushLaunch
          ? 3600 * (1 - Math.exp(-(index - brushLaunch) / 30))
          : 0) +
        (index > brushV2
          ? 5200 * (1 - Math.exp(-(index - brushV2) / 60))
          : 0)) *
        (1 -
          0.08 * brushBell(index % 365, 318, 14) -
          0.06 * brushBell(index % 365, 300, 30)) *
        (weekday === 0 || weekday === 6 ? 0.74 : 1) *
        (1 +
          1.1 * brushBell(index, brushLaunch, 2.2) -
          0.58 * brushBell(index, brushOutage, 0.6) -
          0.07 * brushBell(index, brushPricing, 5) +
          0.5 * brushBell(index, brushV2, 2) +
          0.35 * brushBell(index, brushKeynote, 1.4)) *
        (1 + (jitter - Math.floor(jitter) - 0.5) * 0.07),
    );
    return { date, value };
  },
);

const brushAnnotations: BrushChartAnnotation[] = [
  {
    date: brushStart + DAY * brushLaunch,
    label: "Launch",
    description: "Opened sign ups to everyone",
  },
  {
    date: brushStart + DAY * brushOutage,
    label: "Outage",
    description: "Sync was down for 3 hours",
  },
  {
    date: brushStart + DAY * brushPricing,
    label: "Pricing",
    description: "Free plan limited to 3 devices",
  },
  {
    date: brushStart + DAY * brushV2,
    label: "v2",
    description: "Offline mode and shared spaces",
  },
  {
    date: brushStart + DAY * brushKeynote,
    label: "Keynote",
    description: "Featured at a design conference",
  },
];

const brushRanges: Record<string, [number, number]> = {
  "30d": [brushEnd - 25056e5, brushEnd],
  "90d": [brushEnd - 76896e5, brushEnd],
  "1y": [brushEnd - 314496e5, brushEnd],
  all: [brushStart, brushEnd],
};

const brushRangeOptions = [
  { value: "30d", label: "30D" },
  { value: "90d", label: "90D" },
  { value: "1y", label: "1Y" },
  { value: "all", label: "All" },
];

const brushDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "short",
  day: "numeric",
  year: "numeric",
});
const brushCount = new Intl.NumberFormat("en-US");

const brushChartCode = `<section className="s-demo-card s-demo-card-brush" aria-labelledby={labelId}>
  <div className="s-demo-top s-demo-top-start">
    <div className="s-demo-heading">
      <h3 id={labelId} className="s-demo-title">
        Daily active users
      </h3>
      <p className="s-demo-meta">{meta}</p>
    </div>
    <SegmentedControl
      label="Range"
      options={brushRangeOptions}
      value={preset}
      onValueChange={(next) => setRange(brushRanges[next])}
    />
  </div>
  <BrushChart
    data={brushData}
    label="Daily active users"
    unit="users"
    annotations={brushAnnotations}
    range={range}
    onRangeChange={setRange}
  />
</section>`;

function BrushChartDemo() {
  const labelId = React.useId();
  const [range, setRange] = React.useState<[number, number]>(
    brushRanges["90d"],
  );

  const preset =
    Object.entries(brushRanges).find(
      ([, value]) =>
        432e5 > Math.abs(value[0] - range[0]) &&
        432e5 > Math.abs(value[1] - range[1]),
    )?.[0] ?? "";

  const at = (date: Date | number) =>
    typeof date === "number" ? date : date.getTime();
  const window = brushData.filter(
    (datum) => at(datum.date) >= range[0] - 432e5 && at(datum.date) <= range[1] + 432e5,
  );
  const average = window.length
    ? window.reduce((total, datum) => total + datum.value, 0) / window.length
    : 0;
  const meta = `${brushCount.format(Math.round(average))} a day, ${brushDate.format(range[0])} to ${brushDate.format(range[1])}`;

  return (
    <section
      className="s-demo-card s-demo-card-brush"
      aria-labelledby={labelId}
    >
      <div className="s-demo-top s-demo-top-start">
        <div className="s-demo-heading">
          <h3 id={labelId} className="s-demo-title">
            Daily active users
          </h3>
          <p className="s-demo-meta">{meta}</p>
        </div>
        <SegmentedControl
          label="Range"
          options={brushRangeOptions}
          value={preset}
          onValueChange={(next) => setRange(brushRanges[next])}
        />
      </div>
      <BrushChart
        data={brushData}
        label="Daily active users"
        unit="users"
        annotations={brushAnnotations}
        range={range}
        onRangeChange={setRange}
      />
    </section>
  );
}

/* 华夫图 ------------------------------------------------------------------ */

const waffleCategories: Array<Omit<WaffleCategory, "value">> = [
  { key: "wind-solar", label: "Wind and solar" },
  { key: "hydro", label: "Hydro" },
  { key: "nuclear", label: "Nuclear" },
  { key: "gas", label: "Gas" },
  { key: "coal", label: "Coal" },
  { key: "other", label: "Other" },
];

const waffleSources = {
  de: { total: 507, shares: [43, 4, 1, 15, 26, 11] },
  fr: { total: 494, shares: [14, 12, 65, 6, 0.5, 2.5] },
  uk: { total: 285, shares: [34, 2, 14, 35, 1, 14] },
  us: { total: 4178, shares: [14.5, 6, 18.5, 43, 16, 2] },
};

const waffleCountryNames = {
  de: "Germany",
  fr: "France",
  uk: "United Kingdom",
  us: "United States",
};

const waffleCountryOptions = [
  { value: "de", label: "DE" },
  { value: "fr", label: "FR" },
  { value: "uk", label: "UK" },
  { value: "us", label: "US" },
];

const waffleData = (country: keyof typeof waffleSources): WaffleCategory[] =>
  waffleCategories.map((category, index) => ({
    ...category,
    value:
      Math.round(
        waffleSources[country].total *
          waffleSources[country].shares[index],
      ) / 100,
  }));

const waffleNumbers = {
  de: waffleData("de"),
  fr: waffleData("fr"),
  uk: waffleData("uk"),
  us: waffleData("us"),
};

const waffleFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

const waffleChartCode = `<section className="s-demo-card s-demo-card-waffle" aria-labelledby={labelId}>
  <div className="s-demo-top s-demo-top-start">
    <div className="s-demo-heading">
      <h3 id={labelId} className="s-demo-title">
        Electricity generation, 2023
      </h3>
      <p className="s-demo-meta">{country}, {total} TWh</p>
    </div>
    <SegmentedControl
      label="Country"
      options={waffleCountryOptions}
      value={countryCode}
      onValueChange={setCountryCode}
    />
  </div>
  <WaffleChart
    data={data}
    label={\`Electricity generation by source, \${country}, 2023\`}
    unit="TWh"
    formatValue={waffleFormat.format}
  />
</section>`;

function WaffleChartDemo() {
  const labelId = React.useId();
  const [country, setCountry] = React.useState<keyof typeof waffleSources>(
    "de",
  );
  const countryName = waffleCountryNames[country];

  return (
    <section
      className="s-demo-card s-demo-card-waffle"
      aria-labelledby={labelId}
    >
      <div className="s-demo-top s-demo-top-start">
        <div className="s-demo-heading">
          <h3 id={labelId} className="s-demo-title">
            Electricity generation, 2023
          </h3>
          <p className="s-demo-meta">
            {countryName}, {waffleFormat.format(waffleSources[country].total)}{" "}
            TWh
          </p>
        </div>
        <SegmentedControl
          label="Country"
          options={waffleCountryOptions}
          value={country}
          onValueChange={(next) =>
            setCountry(next as keyof typeof waffleSources)
          }
        />
      </div>
      <WaffleChart
        data={waffleNumbers[country]}
        label={`Electricity generation by source, ${countryName}, 2023`}
        unit="TWh"
        formatValue={waffleFormat.format}
      />
    </section>
  );
}

/* 斜率图 ------------------------------------------------------------------ */

const slopeChannels = [
  { key: "email", label: "Email" },
  { key: "search", label: "Organic search" },
  { key: "direct", label: "Direct" },
  { key: "referral", label: "Referral" },
  { key: "paid-search", label: "Paid search" },
  { key: "social", label: "Paid social" },
];

const slopeRates = {
  na: {
    email: [3.1, 4.6],
    search: [3.4, 3.6],
    direct: [3.9, 3.7],
    referral: [2.6, 3.2],
    "paid-search": [2.8, 2.5],
    social: [1.9, 1.3],
  },
  eu: {
    email: [2.7, 4.1],
    search: [3, 3.3],
    direct: [3.5, 3.4],
    referral: [2.9, 2.8],
    "paid-search": [2.2, 2.4],
    social: [1.6, 1.1],
  },
  apac: {
    email: [2.2, 3.4],
    search: [2.5, 2.4],
    direct: [3.1, 3.3],
    referral: [1.8, 2.6],
    "paid-search": [2.6, 2.1],
    social: [2.3, 1.7],
  },
};

const slopeRegionOptions = [
  { value: "na", label: "Americas" },
  { value: "eu", label: "Europe" },
  { value: "apac", label: "Asia Pacific" },
];

const slopeData = (region: keyof typeof slopeRates): SlopeItem[] =>
  slopeChannels.map((channel) => ({
    ...channel,
    start: slopeRates[region][channel.key as keyof (typeof slopeRates)["na"]][0],
    end: slopeRates[region][channel.key as keyof (typeof slopeRates)["na"]][1],
  }));

const slopeNumbers = {
  na: slopeData("na"),
  eu: slopeData("eu"),
  apac: slopeData("apac"),
};

const slopeChartCode = `<section className="s-demo-card s-demo-card-slope" aria-labelledby={labelId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={labelId} className="s-demo-title">
        Conversion by channel
      </h3>
      <p className="s-demo-meta">Q1 to Q2 2026</p>
    </div>
    <SegmentedControl
      label="Region"
      options={slopeRegionOptions}
      value={region}
      onValueChange={setRegion}
    />
  </div>
  <SlopeChart
    data={slopeNumbers[region]}
    label={\`Conversion rate by channel, \${label}\`}
    startLabel="Q1"
    endLabel="Q2"
    highlightKey="email"
    formatValue={(value) => \`\${value.toFixed(1)}%\`}
    formatChange={(value) => \`\${value >= 0 ? "+" : "−"}\${Math.abs(value).toFixed(1)} pts\`}
  />
</section>`;

function SlopeChartDemo() {
  const labelId = React.useId();
  const [region, setRegion] = React.useState<keyof typeof slopeRates>("na");
  const regionLabel = slopeRegionOptions.find(
    (option) => option.value === region,
  )?.label;

  return (
    <section className="s-demo-card s-demo-card-slope" aria-labelledby={labelId}>
      <div className="s-demo-top">
        <div className="s-demo-heading">
          <h3 id={labelId} className="s-demo-title">
            Conversion by channel
          </h3>
          <p className="s-demo-meta">Q1 to Q2 2026</p>
        </div>
        <SegmentedControl
          label="Region"
          options={slopeRegionOptions}
          value={region}
          onValueChange={(next) =>
            setRegion(next as keyof typeof slopeRates)
          }
        />
      </div>
      <SlopeChart
        data={slopeNumbers[region]}
        label={`Conversion rate by channel, ${regionLabel}`}
        startLabel="Q1"
        endLabel="Q2"
        highlightKey="email"
        formatValue={(value) => `${value.toFixed(1)}%`}
        formatChange={(value) =>
          `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(1)} pts`
        }
      />
    </section>
  );
}

/* 山脊图 ------------------------------------------------------------------ */

const ridgeMonths = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const ridgeDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const ridgeCities = {
  zurich: {
    name: "Zurich",
    mean: [3.4, 5.6, 10.5, 14.6, 18.8, 22.4, 24.4, 23.9, 19.6, 14.3, 8.2, 4.2],
    sd: [3.5, 4, 4.2, 4.2, 4, 3.8, 3.5, 3.5, 3.5, 3.5, 3.5, 3.2],
    snaps: [] as number[],
  },
  lisbon: {
    name: "Lisbon",
    mean: [
      14.8, 16.2, 18.4, 19.9, 22.4, 26.1, 28.3, 28.7, 26.9, 22.9, 18.3, 15.4,
    ],
    sd: [1.8, 2, 2.4, 2.7, 3, 3.3, 3.2, 3, 2.8, 2.4, 2, 1.8],
    snaps: [] as number[],
  },
  denver: {
    name: "Denver",
    mean: [
      7.4, 7.9, 12.3, 15.8, 21.3, 27.9, 31.4, 29.9, 25.5, 18.4, 11.4, 6.6,
    ],
    sd: [4.5, 5, 6, 5.5, 4.5, 4, 2.8, 3, 4.5, 5.5, 5, 4.5],
    snaps: [0, 1, 10, 11],
  },
};

function ridgeRandom(seed: number) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 0x100000000;
  };
}

function buildRidge(city: keyof typeof ridgeCities, seed: number) {
  const random = ridgeRandom(seed);
  const { mean, sd, snaps } = ridgeCities[city];
  const gaussian = () =>
    Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());

  return ridgeMonths.map((month, index) => ({
    id: month.toLowerCase(),
    label: month,
    values: Array.from({ length: ridgeDays[index] }, () =>
      Math.round(
        (snaps.includes(index) && random() < 0.3
          ? mean[index] - 7 + 3 * gaussian()
          : mean[index] +
            2.5 * Number(snaps.includes(index)) +
            gaussian() * sd[index]) * 10,
      ) / 10,
    ),
  }));
}

const ridgeNumbers: Record<keyof typeof ridgeCities, RidgelineSeries[]> = {
  zurich: buildRidge("zurich", 11),
  lisbon: buildRidge("lisbon", 23),
  denver: buildRidge("denver", 37),
};

const ridgeCityOptions = Object.keys(ridgeCities).map((key) => ({
  value: key,
  label: ridgeCities[key as keyof typeof ridgeCities].name,
}));

const ridgelineCode = `<section className="s-demo-card s-demo-card-ridgeline" aria-labelledby={labelId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={labelId} className="s-demo-title">
        Daily highs
      </h3>
      <p className="s-demo-meta">{name}, 2025</p>
    </div>
    <SegmentedControl
      label="City"
      options={ridgeCityOptions}
      value={city}
      onValueChange={setCity}
    />
  </div>
  <Ridgeline
    series={ridgeNumbers[city]}
    label={\`Daily high temperatures in \${name}, 2025\`}
    unit="°"
    domain={[-10, 40]}
  />
</section>`;

function RidgelineDemo() {
  const labelId = React.useId();
  const [city, setCity] = React.useState<keyof typeof ridgeCities>("zurich");
  const name = ridgeCities[city].name;

  return (
    <section
      className="s-demo-card s-demo-card-ridgeline"
      aria-labelledby={labelId}
    >
      <div className="s-demo-top">
        <div className="s-demo-heading">
          <h3 id={labelId} className="s-demo-title">
            Daily highs
          </h3>
          <p className="s-demo-meta">{name}, 2025</p>
        </div>
        <SegmentedControl
          label="City"
          options={ridgeCityOptions}
          value={city}
          onValueChange={(next) =>
            setCity(next as keyof typeof ridgeCities)
          }
        />
      </div>
      <Ridgeline
        series={ridgeNumbers[city]}
        label={`Daily high temperatures in ${name}, 2025`}
        unit="°"
        domain={[-10, 40]}
      />
    </section>
  );
}

/* 热力图 ------------------------------------------------------------------ */

const heatmapYears = ["2025", "2024", "2023"];
const heatmapThresholds: [number, number, number] = [3, 6, 10];
const heatmapRepositories = [
  "atlas-web",
  "billing-api",
  "design-tokens",
  "atlas-web",
];

function buildHeatmapDays(year: number): ActivityDay[] {
  let seed = 7919 * year;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 0x100000000;
  };

  const releases = [
    Date.UTC(year, 2, 18 + (year % 3)),
    Date.UTC(year, 5, 24 - (year % 4)),
    Date.UTC(year, 9, 8 + (year % 5)),
  ];
  const holidaysStart = Date.UTC(year, 7, 4 + (year % 3) * 3);
  const days: ActivityDay[] = [];

  for (
    let date = Date.UTC(year, 0, 1);
    date <= Date.UTC(year, 11, 31);
    date += DAY
  ) {
    const weekday = new Date(date).getUTCDay();
    const weekend = weekday === 0 || weekday === 6;
    const holiday =
      (date >= holidaysStart && date < holidaysStart + 10368e5) ||
      date >= Date.UTC(year, 11, 22);
    const release = releases.some(
      (moment) => date <= moment && moment - date < 13824e5,
    );
    const probability = holiday
      ? 0.05
      : release
        ? weekend
          ? 0.45
          : 0.98
        : weekend
          ? 0.16
          : 0.8;
    const intensity =
      (release ? 8.5 : 4.4) * (0.35 + random() ** 1.7 * 1.5) +
      Number(weekday === 2 || weekday === 3);
    days.push({
      date: new Date(date).toISOString().slice(0, 10),
      count:
        random() < probability ? Math.max(1, Math.round(intensity)) : 0,
    });
  }

  return days;
}

const heatmapDays: Record<string, ActivityDay[]> = {
  "2025": buildHeatmapDays(2025),
  "2024": buildHeatmapDays(2024),
  "2023": buildHeatmapDays(2023),
};

const heatmapYearOptions = heatmapYears.map((year) => ({
  value: year,
  label: year,
}));

const heatmapDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  weekday: "long",
  month: "long",
  day: "numeric",
});

const counted = (count: number, one: string, other: string) =>
  `${count} ${count === 1 ? one : other}`;

function heatmapDetail(date: string, days: ActivityDay[]) {
  if (!date) {
    return "Select a day to see what was shipped.";
  }

  const count = days.find((day) => day.date === date)?.count ?? 0;
  const label = heatmapDate.format(new Date(`${date}T00:00:00Z`));

  if (!count) {
    return `${label}: no contributions.`;
  }

  const hash = [...date].reduce(
    (total, character) => (31 * total + character.charCodeAt(0)) % 9973,
    7,
  );
  const pulls = Math.round(count * (0.12 + (hash % 5) * 0.03));
  const reviews = Math.round(count * (0.14 + (pulls % 7) * 0.02));
  const commits = Math.max(0, count - pulls - reviews);
  const repository =
    heatmapRepositories[commits % heatmapRepositories.length];
  const parts = [
    commits && counted(commits, "commit", "commits"),
    pulls && counted(pulls, "pull request", "pull requests"),
    reviews && counted(reviews, "review", "reviews"),
  ].filter((part): part is string => Boolean(part));
  const summary =
    parts.length > 1
      ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`
      : parts[0];

  return `${label}: ${summary}, mostly in ${repository}.`;
}

function remapSelectedDate(date: string, year: string) {
  const [, month, day] = date.split("-").map(Number);
  const next = new Date(Date.UTC(Number(year), month - 1, day));
  return next.getUTCMonth() === month - 1
    ? next.toISOString().slice(0, 10)
    : `${year}-02-28`;
}

const activityHeatmapCode = `<section
  className="s-demo-card s-demo-card-heatmap"
  aria-label="Emma Collins's contributions"
>
  <ActivityHeatmap
    days={heatmapDays[year]}
    label={\`Emma Collins's contributions in \${year}\`}
    period={year}
    thresholds={heatmapThresholds}
    selectedDate={selectedDate}
    onSelectDate={setSelectedDate}
    actions={
      <SegmentedControl
        label="Year"
        options={heatmapYearOptions}
        value={year}
        onValueChange={setYear}
      />
    }
  />
  <p className="s-demo-detail" aria-live="polite">
    {detail}
  </p>
</section>`;

function ActivityHeatmapDemo() {
  const [year, setYear] = React.useState("2025");
  const [selectedDate, setSelectedDate] = React.useState("2025-03-18");
  const days = heatmapDays[year];

  return (
    <section
      className="s-demo-card s-demo-card-heatmap"
      aria-label="Emma Collins's contributions"
    >
      <ActivityHeatmap
        days={days}
        label={`Emma Collins's contributions in ${year}`}
        period={year}
        thresholds={heatmapThresholds}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        actions={
          <SegmentedControl
            label="Year"
            options={heatmapYearOptions}
            value={year}
            onValueChange={(next) => {
              setYear(next);
              setSelectedDate((current) => remapSelectedDate(current, next));
            }}
          />
        }
      />
      <p className="s-demo-detail" aria-live="polite">
        {heatmapDetail(selectedDate, days)}
      </p>
    </section>
  );
}

/* 树图 -------------------------------------------------------------------- */

type RegionRow = [string, number, number, number, number];

const treemapRegions: Record<string, RegionRow[]> = {
  "North America": [
    ["United States", 18400, 4210, 24, 112],
    ["Canada", 2350, 690, 19, 108],
    ["Mexico", 610, 240, 41, 101],
  ],
  Europe: [
    ["Germany", 4120, 1180, 28, 114],
    ["United Kingdom", 3860, 1090, 17, 109],
    ["France", 2240, 720, 22, 106],
    ["Netherlands", 1310, 410, 31, 115],
    ["Nordics", 1580, 430, 26, 117],
    ["Spain", 890, 330, 36, 103],
  ],
  "Asia Pacific": [
    ["Japan", 2760, 520, 33, 111],
    ["Australia", 1690, 510, 21, 107],
    ["India", 980, 610, 58, 99],
    ["Singapore", 720, 190, 29, 110],
    ["South Korea", 840, 230, 45, 104],
  ],
  "Latin America": [
    ["Brazil", 1240, 560, 49, 102],
    ["Chile", 330, 140, 27, 100],
    ["Colombia", 290, 150, 52, 98],
    ["Argentina", 260, 130, 12, 95],
  ],
};

const treemapPlans = [
  { id: "team", label: "Team", arr: 0.22, customers: 0.62, growth: -4, retention: -9 },
  { id: "business", label: "Business", arr: 0.38, customers: 0.3, growth: 1, retention: 0 },
  { id: "enterprise", label: "Enterprise", arr: 0.4, customers: 0.08, growth: 6, retention: 8 },
];

const treemapSlug = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const treemapSizeOptions = [
  { value: "arr", label: "ARR" },
  { value: "customers", label: "Customers" },
];

const treemapShadeOptions = [
  { value: "growth", label: "Growth" },
  { value: "retention", label: "Retention" },
];

const treemapMoney = (value: number) =>
  value >= 1e3 ? `$${(value / 1e3).toFixed(1)}M` : `$${Math.round(value)}K`;
const treemapCustomers = (value: number) =>
  value >= 1e3 ? `${(value / 1e3).toFixed(1)}K` : `${Math.round(value)}`;

const treemapCode = `<section className="s-demo-card s-demo-card-treemap" aria-labelledby={labelId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={labelId} className="s-demo-title">
        Book of business
      </h3>
      <p className="s-demo-meta">By region, country, and plan</p>
    </div>
    <div className="s-demo-controls s-demo-controls-tight">
      <SegmentedControl
        label="Size by"
        options={treemapSizeOptions}
        value={size}
        onValueChange={setSize}
      />
      <SegmentedControl
        label="Shade by"
        options={treemapShadeOptions}
        value={shade}
        onValueChange={setShade}
      />
    </div>
  </div>
  <Treemap
    data={data}
    label={size === "arr" ? "Annual recurring revenue" : "Customers"}
    formatValue={size === "arr" ? treemapMoney : treemapCustomers}
    colorLabel={shade === "growth" ? "Growth" : "Net retention"}
    formatColor={(value) =>
      shade === "growth" ? \`\${value > 0 ? "+" : ""}\${Math.round(value)}%\` : \`\${Math.round(value)}%\`
    }
  />
</section>`;

function TreemapDemo() {
  const labelId = React.useId();
  const [size, setSize] = React.useState<"arr" | "customers">("arr");
  const [shade, setShade] = React.useState<"growth" | "retention">("growth");

  const data = React.useMemo<TreemapNode>(
    () => ({
      id: "all",
      label: "All regions",
      children: Object.entries(treemapRegions).map(([region, rows]) => ({
        id: treemapSlug(region),
        label: region,
        children: rows.map(([country, arr, customers, growth, retention]) => ({
          id: `${treemapSlug(region)}/${treemapSlug(country)}`,
          label: country,
          children: treemapPlans.map((plan) => ({
            id: `${treemapSlug(region)}/${treemapSlug(country)}/${plan.id}`,
            label: plan.label,
            value:
              Math.round(
                (size === "arr"
                  ? arr * plan.arr
                  : customers * plan.customers) * 10,
              ) / 10,
            color:
              shade === "growth"
                ? growth + plan.growth
                : retention + plan.retention,
          })),
        })),
      })),
    }),
    [size, shade],
  );

  return (
    <section
      className="s-demo-card s-demo-card-treemap"
      aria-labelledby={labelId}
    >
      <div className="s-demo-top">
        <div className="s-demo-heading">
          <h3 id={labelId} className="s-demo-title">
            Book of business
          </h3>
          <p className="s-demo-meta">By region, country, and plan</p>
        </div>
        <div className="s-demo-controls s-demo-controls-tight">
          <SegmentedControl
            label="Size by"
            options={treemapSizeOptions}
            value={size}
            onValueChange={(next) => setSize(next as "arr" | "customers")}
          />
          <SegmentedControl
            label="Shade by"
            options={treemapShadeOptions}
            value={shade}
            onValueChange={(next) =>
              setShade(next as "growth" | "retention")
            }
          />
        </div>
      </div>
      <Treemap
        data={data}
        label={size === "arr" ? "Annual recurring revenue" : "Customers"}
        formatValue={size === "arr" ? treemapMoney : treemapCustomers}
        colorLabel={shade === "growth" ? "Growth" : "Net retention"}
        formatColor={(value) =>
          shade === "growth"
            ? `${value > 0 ? "+" : ""}${Math.round(value)}%`
            : `${Math.round(value)}%`
        }
      />
    </section>
  );
}

export const chartsExamples: Record<string, Example[]> = {
  "line-chart": [
    { title: "注册趋势", code: lineChartCode, node: <LineChartDemo />, canvas: true },
  ],
  "bar-chart": [
    { title: "一周活跃分钟", code: barChartCode, node: <BarChartDemo />, canvas: true },
  ],
  sparkline: [
    { title: "日活趋势", code: sparklineCode, node: <SparklineDemo />, canvas: true },
  ],
  "donut-chart": [
    { title: "访问来源", code: donutChartCode, node: <DonutChartDemo />, canvas: true },
  ],
  streamgraph: [
    {
      title: "工单主题",
      code: streamgraphCode,
      node: <StreamgraphDemo />,
      canvas: true,
    },
  ],
  "brush-chart": [
    { title: "日活区间", code: brushChartCode, node: <BrushChartDemo />, canvas: true },
  ],
  "waffle-chart": [
    { title: "发电结构", code: waffleChartCode, node: <WaffleChartDemo />, canvas: true },
  ],
  "slope-chart": [
    { title: "渠道转化", code: slopeChartCode, node: <SlopeChartDemo />, canvas: true },
  ],
  gauge: [
    { title: "工作区健康度", code: gaugeCode, node: <GaugeDemo />, canvas: true },
  ],
  "activity-heatmap": [
    {
      title: "贡献日历",
      code: activityHeatmapCode,
      node: <ActivityHeatmapDemo />,
      canvas: true,
    },
  ],
  "animated-counter": [
    {
      title: "累计响应数",
      code: animatedCounterCode,
      node: <AnimatedCounterDemo />,
      canvas: true,
    },
  ],
  ridgeline: [
    { title: "每日最高气温", code: ridgelineCode, node: <RidgelineDemo />, canvas: true },
  ],
  treemap: [
    { title: "业务结构", code: treemapCode, node: <TreemapDemo />, canvas: true },
  ],
  "split-bar": [
    { title: "流量来源", code: splitBarCode, node: <SplitBarDemo />, canvas: true },
  ],
};