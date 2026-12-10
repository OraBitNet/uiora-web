"use client";

import * as React from "react";

import { ActivityHeatmap } from "@/registry/uiora/activity-heatmap/activity-heatmap";
import { AnimatedCounter } from "@/registry/uiora/animated-counter/animated-counter";
import { BarChart } from "@/registry/uiora/bar-chart/bar-chart";
import { BrushChart } from "@/registry/uiora/brush-chart/brush-chart";
import { DonutChart } from "@/registry/uiora/donut-chart/donut-chart";
import { Gauge } from "@/registry/uiora/gauge/gauge";
import {
  LineChart,
  type LineChartDatum,
  type LineChartSeries,
} from "@/registry/uiora/line-chart/line-chart";
import { Ridgeline } from "@/registry/uiora/ridgeline/ridgeline";
import { SlopeChart, type SlopeChartDatum } from "@/registry/uiora/slope-chart/slope-chart";
import { Sparkline } from "@/registry/uiora/sparkline/sparkline";
import { SplitBar, type SplitSegment } from "@/registry/uiora/split-bar/split-bar";
import { Streamgraph } from "@/registry/uiora/streamgraph/streamgraph";
import { Treemap, type TreemapNode } from "@/registry/uiora/treemap/treemap";
import {
  WaffleChart,
  type WaffleCategory,
} from "@/registry/uiora/waffle-chart/waffle-chart";

import type { Example } from "./types";

/* 静态数据 ----------------------------------------------------------------
 * 所有示例数据都在模块顶层用固定公式与固定日期生成，不读取 Date.now 或
 * Math.random，服务端与客户端得到同一份结果。
 */

const DAY = 24 * 60 * 60 * 1000;
const MONTH_LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function civilLabels(count: number, year: number, month: number, day: number) {
  const labels: { label: string; axisLabel: string }[] = [];
  let y = year;
  let m = month;
  let d = day;
  for (let index = 0; index < count; index += 1) {
    labels.push({ label: `${m}月${d}日`, axisLabel: `${y}年${m}月${d}日` });
    d += 1;
    if (d > MONTH_LENGTHS[m - 1]) {
      d = 1;
      m += 1;
      if (m > 12) {
        m = 1;
        y += 1;
      }
    }
  }
  return labels;
}

function wave(index: number, phase: number) {
  return Math.sin((index + phase) / 4.4) + 0.35 * Math.sin((index + phase) / 13);
}

/* 折线图 ------------------------------------------------------------------ */

const lineDays = civilLabels(90, 2025, 9, 3);

const lineData: LineChartDatum[] = lineDays.map((item, index) => ({
  key: `day-${index}`,
  label: item.label,
  axisLabel: item.axisLabel,
  values: {
    current: Math.round(420 + 210 * wave(index, 0) + index * 2.4),
    previous: Math.round(360 + 150 * wave(index, 9) + index * 1.8),
  },
}));

const lineRanges: Record<string, LineChartDatum[]> = {
  "7d": lineData.slice(-7),
  "30d": lineData.slice(-30),
  "90d": lineData,
};

const lineSeries: LineChartSeries[] = [
  { key: "current", label: "本期", area: true },
  { key: "previous", label: "上一周期", dashed: true },
];

const lineChartCode = `const [range, setRange] = React.useState("30d");

<div className="s-chart-demo">
  <div className="s-chart-toolbar">
    <div className="s-demo-seg">
      <button
        type="button"
        aria-pressed={range === "7d"}
        onClick={() => setRange("7d")}
      >
        <span>7 天</span>
      </button>
      <button
        type="button"
        aria-pressed={range === "30d"}
        onClick={() => setRange("30d")}
      >
        <span>30 天</span>
      </button>
      <button
        type="button"
        aria-pressed={range === "90d"}
        onClick={() => setRange("90d")}
      >
        <span>90 天</span>
      </button>
    </div>
  </div>
  <LineChart
    data={lineRanges[range]}
    series={lineSeries}
    label="注册量趋势"
    unit="人"
  />
</div>`;

function LineChartDemo() {
  const [range, setRange] = React.useState("30d");

  return (
    <div className="s-chart-demo">
      <div className="s-chart-toolbar">
        <div className="s-demo-seg">
          <button
            type="button"
            aria-pressed={range === "7d"}
            onClick={() => setRange("7d")}
          >
            <span>7 天</span>
          </button>
          <button
            type="button"
            aria-pressed={range === "30d"}
            onClick={() => setRange("30d")}
          >
            <span>30 天</span>
          </button>
          <button
            type="button"
            aria-pressed={range === "90d"}
            onClick={() => setRange("90d")}
          >
            <span>90 天</span>
          </button>
        </div>
      </div>
      <LineChart
        data={lineRanges[range]}
        series={lineSeries}
        label="注册量趋势"
        unit="人"
      />
    </div>
  );
}

const lineLoadingCode = `<div className="s-chart-demo">
  <LineChart
    data={lineRanges["30d"]}
    series={lineSeries}
    label="注册量趋势"
    unit="人"
    loading
  />
</div>`;

function LineChartLoadingDemo() {
  return (
    <div className="s-chart-demo">
      <LineChart
        data={lineRanges["30d"]}
        series={lineSeries}
        label="注册量趋势"
        unit="人"
        loading
      />
    </div>
  );
}

/* 柱状图 ------------------------------------------------------------------ */

const weeklyMinutes = [
  { key: "mon", label: "周一", value: 212 },
  { key: "tue", label: "周二", value: 268 },
  { key: "wed", label: "周三", value: 244 },
  { key: "thu", label: "周四", value: 291 },
  { key: "fri", label: "周五", value: 320 },
  { key: "sat", label: "周六", value: 258 },
  { key: "sun", label: "周日", value: 196 },
];

const barChartCode = `<div className="s-chart-demo">
  <BarChart
    data={weeklyMinutes}
    label="活跃分钟数"
    period="12 月 1 日 – 12 月 7 日"
    unit="分钟"
    averageLabel="日均"
    valueLabel="合计"
  />
</div>`;

function BarChartDemo() {
  return (
    <div className="s-chart-demo">
      <BarChart
        data={weeklyMinutes}
        label="活跃分钟数"
        period="12 月 1 日 – 12 月 7 日"
        unit="分钟"
        averageLabel="日均"
        valueLabel="合计"
      />
    </div>
  );
}

/* 迷你趋势线 -------------------------------------------------------------- */

const sparkLabels = civilLabels(12, 2025, 12, 1).map((item) => item.label);

const sparkAccent = [42, 48, 45, 58, 54, 66, 61, 72, 68, 79, 84, 88];
const sparkSuccess = [64, 66, 63, 69, 72, 70, 74, 77, 75, 79, 82, 85];
const sparkDanger = [18, 14, 19, 12, 16, 11, 15, 10, 13, 9, 12, 8];

const sparklineCode = `<div className="s-chart-demo-narrow">
  <Sparkline
    data={sparkAccent}
    label="本周活跃时长"
    value={sparkAccent[sparkAccent.length - 1]}
    change={0.128}
    tone="accent"
    labels={sparkLabels}
  />
  <Sparkline
    data={sparkSuccess}
    label="本周任务完成率"
    value={sparkSuccess[sparkSuccess.length - 1]}
    change={0.064}
    tone="success"
    labels={sparkLabels}
  />
  <Sparkline
    data={sparkDanger}
    label="本周错误率"
    value={sparkDanger[sparkDanger.length - 1]}
    change={-0.021}
    tone="danger"
    labels={sparkLabels}
    interactive={false}
  />
</div>`;

function SparklineDemo() {
  return (
    <div className="s-chart-demo-narrow">
      <Sparkline
        data={sparkAccent}
        label="本周活跃时长"
        value={sparkAccent[sparkAccent.length - 1]}
        change={0.128}
        tone="accent"
        labels={sparkLabels}
      />
      <Sparkline
        data={sparkSuccess}
        label="本周任务完成率"
        value={sparkSuccess[sparkSuccess.length - 1]}
        change={0.064}
        tone="success"
        labels={sparkLabels}
      />
      <Sparkline
        data={sparkDanger}
        label="本周错误率"
        value={sparkDanger[sparkDanger.length - 1]}
        change={-0.021}
        tone="danger"
        labels={sparkLabels}
        interactive={false}
      />
    </div>
  );
}

/* 环形图 ------------------------------------------------------------------ */

const trafficSources = [
  { key: "search", label: "自然搜索", value: 4860 },
  { key: "direct", label: "直接访问", value: 3210 },
  { key: "social", label: "社交媒体", value: 2480 },
  { key: "referral", label: "推荐链接", value: 1340 },
  { key: "other", label: "其他", value: 620 },
];

const donutChartCode = `<div className="s-chart-demo">
  <DonutChart
    data={trafficSources}
    label="流量来源"
    unit="次"
    totalLabel="总访问"
  />
</div>`;

function DonutChartDemo() {
  return (
    <div className="s-chart-demo">
      <DonutChart
        data={trafficSources}
        label="流量来源"
        unit="次"
        totalLabel="总访问"
      />
    </div>
  );
}

/* 流图 -------------------------------------------------------------------- */

const ticketTopics = [
  { key: "billing", label: "计费" },
  { key: "login", label: "登录" },
  { key: "performance", label: "性能" },
  { key: "integration", label: "集成" },
];

const ticketWeeks = Array.from({ length: 8 }, (_, week) => ({
  key: `week-${week}`,
  label: `第 ${week + 1} 周`,
  axisLabel: `2025 年第 ${week + 1} 周`,
  values: {
    billing: Math.round(42 + 10 * Math.sin(week / 1.7) + week),
    login: Math.round(36 + 8 * Math.cos(week / 1.4) + week * 0.8),
    performance: Math.round(28 + 9 * Math.sin(week / 2.1 + 1) + week * 0.6),
    integration: Math.round(22 + 7 * Math.cos(week / 2.4 + 2) + week * 0.5),
  },
}));

const streamgraphCode = `<div className="s-chart-demo">
  <Streamgraph
    data={ticketWeeks}
    series={ticketTopics}
    label="工单主题变化"
    unit="件"
    legend
    directLabels
  />
</div>`;

function StreamgraphDemo() {
  return (
    <div className="s-chart-demo">
      <Streamgraph
        data={ticketWeeks}
        series={ticketTopics}
        label="工单主题变化"
        unit="件"
        legend
        directLabels
      />
    </div>
  );
}

/* 区间刷选图 -------------------------------------------------------------- */

const brushStart = Date.UTC(2025, 0, 1);

const dailyActive = Array.from({ length: 365 }, (_, index) => ({
  date: brushStart + index * DAY,
  value:
    Math.round(
      820 + 260 * Math.sin(index / 24) + 120 * Math.cos(index / 9) + index * 0.4,
    ) + (index > 240 ? 180 : 0),
}));

const dailyNotes = [
  { date: Date.UTC(2025, 2, 15), label: "v2.4 发布", description: "新增批量导出" },
  { date: Date.UTC(2025, 8, 1), label: "秋季活动", description: "日活达到峰值" },
];

const brushChartCode = `<div className="s-chart-demo">
  <BrushChart
    data={dailyActive}
    label="全年日活"
    unit="次"
    annotations={dailyNotes}
    defaultRange={[Date.UTC(2025, 8, 1), Date.UTC(2025, 10, 1)]}
  />
</div>`;

function BrushChartDemo() {
  return (
    <div className="s-chart-demo">
      <BrushChart
        data={dailyActive}
        label="全年日活"
        unit="次"
        annotations={dailyNotes}
        defaultRange={[Date.UTC(2025, 8, 1), Date.UTC(2025, 10, 1)]}
      />
    </div>
  );
}

/* 华夫图 ------------------------------------------------------------------ */

const powerMix: WaffleCategory[] = [
  { key: "coal", label: "煤电", value: 38 },
  { key: "gas", label: "天然气", value: 24 },
  { key: "wind", label: "风电", value: 18 },
  { key: "solar", label: "光伏", value: 12 },
  { key: "nuclear", label: "核电", value: 8 },
];

const waffleChartCode = `<div className="s-chart-demo">
  <WaffleChart data={powerMix} label="发电结构" unit="%" />
</div>`;

function WaffleChartDemo() {
  return (
    <div className="s-chart-demo">
      <WaffleChart data={powerMix} label="发电结构" unit="%" />
    </div>
  );
}

/* 斜率图 ------------------------------------------------------------------ */

const channelRates: SlopeChartDatum[] = [
  { key: "search", label: "自然搜索", start: 3.2, end: 4.1 },
  { key: "ads", label: "付费广告", start: 2.4, end: 2.9 },
  { key: "email", label: "邮件", start: 1.8, end: 3.6 },
  { key: "social", label: "社交", start: 1.1, end: 1.4 },
  { key: "direct", label: "直接访问", start: 4.6, end: 4.9 },
];

const slopeChartCode = `<div className="s-chart-demo">
  <SlopeChart
    data={channelRates}
    label="渠道转化率变化"
    startLabel="2026 Q1"
    endLabel="2026 Q2"
    highlightKey="email"
    formatValue={(value) => \`\${value.toFixed(1)}%\`}
  />
</div>`;

function SlopeChartDemo() {
  return (
    <div className="s-chart-demo">
      <SlopeChart
        data={channelRates}
        label="渠道转化率变化"
        startLabel="2026 Q1"
        endLabel="2026 Q2"
        highlightKey="email"
        formatValue={(value) => `${value.toFixed(1)}%`}
      />
    </div>
  );
}

/* 仪表盘 ------------------------------------------------------------------ */

const gaugeCode = `<div className="s-chart-demo-narrow">
  <Gauge
    value={72}
    label="磁盘占用"
    detail="1.4 TB / 2 TB"
    thresholds={[
      { from: 0, tone: "success", label: "宽裕" },
      { from: 60, tone: "warning", label: "偏高" },
      { from: 85, tone: "danger", label: "告急" },
    ]}
  />
</div>`;

function GaugeDemo() {
  return (
    <div className="s-chart-demo-narrow">
      <Gauge
        value={72}
        label="磁盘占用"
        detail="1.4 TB / 2 TB"
        thresholds={[
          { from: 0, tone: "success", label: "宽裕" },
          { from: 60, tone: "warning", label: "偏高" },
          { from: 85, tone: "danger", label: "告急" },
        ]}
      />
    </div>
  );
}

/* 活动热力图 -------------------------------------------------------------- */

interface HeatDay {
  date: string;
  count: number;
}

function heatDays(year: number): HeatDay[] {
  const days: HeatDay[] = [];
  const start = Date.UTC(year, 0, 1);
  const end = Date.UTC(year + 1, 0, 1);
  let index = 0;
  for (let time = start; time < end; time += DAY, index += 1) {
    const date = new Date(time);
    const label = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(
      2,
      "0",
    )}-${String(date.getUTCDate()).padStart(2, "0")}`;
    const weekday = date.getUTCDay();
    const base = weekday === 0 || weekday === 6 ? 2 : 5;
    const count = Math.max(
      0,
      Math.round(base + 3 * Math.sin(index / 6.5) + 2 * Math.cos(index / 19)),
    );
    days.push({ date: label, count });
  }
  return days;
}

const heat2025 = heatDays(2025);
const heatRecent = heat2025.slice(-92);

const activityHeatmapCode = `const [span, setSpan] = React.useState("year");
const [selected, setSelected] = React.useState("2025-12-02");
const days = span === "year" ? heat2025 : heatRecent;

<div className="s-chart-demo">
  <ActivityHeatmap
    days={days}
    label="贡献记录"
    period={span === "year" ? "2025 年" : "近 3 个月"}
    unit={{ one: "次提交", other: "次提交" }}
    selectedDate={selected}
    onSelectDate={setSelected}
    weekStartsOn={1}
    actions={
      <div className="s-demo-seg">
        <button
          type="button"
          aria-pressed={span === "year"}
          onClick={() => setSpan("year")}
        >
          <span>全年</span>
        </button>
        <button
          type="button"
          aria-pressed={span === "recent"}
          onClick={() => setSpan("recent")}
        >
          <span>近 3 个月</span>
        </button>
      </div>
    }
  />
</div>`;

function ActivityHeatmapDemo() {
  const [span, setSpan] = React.useState("year");
  const [selected, setSelected] = React.useState("2025-12-02");
  const days = span === "year" ? heat2025 : heatRecent;

  return (
    <div className="s-chart-demo">
      <ActivityHeatmap
        days={days}
        label="贡献记录"
        period={span === "year" ? "2025 年" : "近 3 个月"}
        unit={{ one: "次提交", other: "次提交" }}
        selectedDate={selected}
        onSelectDate={setSelected}
        weekStartsOn={1}
        actions={
          <div className="s-demo-seg">
            <button
              type="button"
              aria-pressed={span === "year"}
              onClick={() => setSpan("year")}
            >
              <span>全年</span>
            </button>
            <button
              type="button"
              aria-pressed={span === "recent"}
              onClick={() => setSpan("recent")}
            >
              <span>近 3 个月</span>
            </button>
          </div>
        }
      />
    </div>
  );
}

/* 动态计数器 -------------------------------------------------------------- */

const animatedCounterCode = `<div className="s-chart-demo-narrow">
  <AnimatedCounter
    value={1284520}
    label="本次筹款金额"
    prefix="¥"
    animateOnView
  />
</div>`;

function AnimatedCounterDemo() {
  return (
    <div className="s-chart-demo-narrow">
      <AnimatedCounter
        value={1284520}
        label="本次筹款金额"
        prefix="¥"
        animateOnView
      />
    </div>
  );
}

/* 山脊图 ------------------------------------------------------------------ */

function latency(region: number) {
  return Array.from({ length: 40 }, (_, index) =>
    Math.round(
      90 +
        region * 18 +
        26 * Math.sin((index + region * 3) / 3.4) +
        12 * Math.cos(index / 2.1),
    ),
  );
}

const latencyByRegion = [
  { id: "shanghai", label: "上海", values: latency(0) },
  { id: "beijing", label: "北京", values: latency(1) },
  { id: "guangzhou", label: "广州", values: latency(2) },
  { id: "chengdu", label: "成都", values: latency(3) },
  { id: "singapore", label: "新加坡", values: latency(4) },
];

const ridgelineCode = `<div className="s-chart-demo">
  <Ridgeline series={latencyByRegion} label="各地区 API 延迟" unit="毫秒" />
</div>`;

function RidgelineDemo() {
  return (
    <div className="s-chart-demo">
      <Ridgeline series={latencyByRegion} label="各地区 API 延迟" unit="毫秒" />
    </div>
  );
}

/* 树图 -------------------------------------------------------------------- */

const arrBreakdown: TreemapNode[] = [
  {
    id: "collab",
    label: "协作套件",
    children: [
      { id: "docs", label: "文档", value: 860 },
      { id: "sheets", label: "表格", value: 540 },
      { id: "slides", label: "演示", value: 320 },
    ],
  },
  {
    id: "data",
    label: "数据平台",
    children: [
      { id: "warehouse", label: "仓库", value: 720 },
      { id: "pipeline", label: "管道", value: 380 },
      { id: "dashboard", label: "看板", value: 260 },
    ],
  },
  {
    id: "infra",
    label: "基础设施",
    children: [
      { id: "compute", label: "计算", value: 640 },
      { id: "storage", label: "存储", value: 410 },
      { id: "network", label: "网络", value: 220 },
    ],
  },
];

const treemapCode = `<div className="s-chart-demo">
  <Treemap
    data={arrBreakdown}
    label="ARR 构成"
    formatValue={(value) => \`¥\${value} 万\`}
    height={420}
  />
</div>`;

function TreemapDemo() {
  return (
    <div className="s-chart-demo">
      <Treemap
        data={arrBreakdown}
        label="ARR 构成"
        formatValue={(value) => `¥${value} 万`}
        height={420}
      />
    </div>
  );
}

/* 分段条 ------------------------------------------------------------------ */

const q4Budget: SplitSegment[] = [
  { id: "rnd", label: "研发", value: 420 },
  { id: "marketing", label: "市场", value: 260 },
  { id: "sales", label: "销售", value: 310 },
  { id: "ops", label: "运营", value: 180 },
  { id: "other", label: "其他", value: 90 },
];

const splitBarCode = `<div className="s-chart-demo">
  <SplitBar
    segments={q4Budget}
    title="Q4 预算分配"
    description="按部门拆分，点击图例可以隐藏。"
    label="Q4 预算分配"
    unit=" 万元"
    locale="zh-CN"
  />
</div>`;

function SplitBarDemo() {
  return (
    <div className="s-chart-demo">
      <SplitBar
        segments={q4Budget}
        title="Q4 预算分配"
        description="按部门拆分，点击图例可以隐藏。"
        label="Q4 预算分配"
        unit=" 万元"
        locale="zh-CN"
      />
    </div>
  );
}

export const chartsExamples: Record<string, Example[]> = {
  "line-chart": [
    { title: "注册趋势", code: lineChartCode, node: <LineChartDemo /> },
    { title: "加载状态", code: lineLoadingCode, node: <LineChartLoadingDemo /> },
  ],
  "bar-chart": [{ title: "一周活跃分钟", code: barChartCode, node: <BarChartDemo /> }],
  sparkline: [{ title: "KPI 趋势行", code: sparklineCode, node: <SparklineDemo /> }],
  "donut-chart": [{ title: "流量来源", code: donutChartCode, node: <DonutChartDemo /> }],
  streamgraph: [{ title: "工单主题", code: streamgraphCode, node: <StreamgraphDemo /> }],
  "brush-chart": [{ title: "全年日活", code: brushChartCode, node: <BrushChartDemo /> }],
  "waffle-chart": [{ title: "发电结构", code: waffleChartCode, node: <WaffleChartDemo /> }],
  "slope-chart": [{ title: "渠道转化率", code: slopeChartCode, node: <SlopeChartDemo /> }],
  gauge: [{ title: "磁盘占用", code: gaugeCode, node: <GaugeDemo /> }],
  "activity-heatmap": [
    { title: "全年贡献", code: activityHeatmapCode, node: <ActivityHeatmapDemo /> },
  ],
  "animated-counter": [
    { title: "筹款金额", code: animatedCounterCode, node: <AnimatedCounterDemo /> },
  ],
  ridgeline: [{ title: "API 延迟分布", code: ridgelineCode, node: <RidgelineDemo /> }],
  treemap: [{ title: "ARR 结构", code: treemapCode, node: <TreemapDemo /> }],
  "split-bar": [{ title: "Q4 预算", code: splitBarCode, node: <SplitBarDemo /> }],
};