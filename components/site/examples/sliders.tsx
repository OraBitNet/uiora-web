"use client";

import * as React from "react";
import { Slider } from "@/components/uiora/slider/slider";
import { ElasticSlider } from "@/components/uiora/elastic-slider/elastic-slider";
import { RangeHistogramSlider } from "@/components/uiora/range-histogram-slider/range-histogram-slider";
import { RulerSlider } from "@/components/uiora/ruler-slider/ruler-slider";
import { WindowRange } from "@/components/uiora/window-range/window-range";
import { LensRange } from "@/components/uiora/lens-range/lens-range";

import type { Example } from "./types";

const sliderCode = `<Slider
  label="缩放"
  min={50}
  max={200}
  defaultValue={120}
  format={value => \`\${value}%\`}
/>`;

const sliderRangeCode = `<Slider
  label="价格区间"
  min={0}
  max={1000}
  step={50}
  value={range}
  onValueChange={setRange}
  marks={[
    { value: 0, label: "¥0" },
    { value: 500, label: "¥500" },
    { value: 1000, label: "¥1k" },
  ]}
  format={value => \`¥\${value}\`}
/>`;

const sliderDisabledCode = `<Slider label="已锁定" defaultValue={40} disabled />`;

const elasticSliderCode = `<ElasticSlider
  label="亮度"
  defaultValue={65}
  format={value => \`\${value}%\`}
/>`;

const elasticSliderMarksCode = `<ElasticSlider
  label="强度"
  defaultValue={40}
  marks={[
    { value: 0, label: "关闭" },
    { value: 50, label: "中" },
    { value: 100, label: "满" },
  ]}
/>`;

const rangeHistogramSliderCode = `<RangeHistogramSlider
  label="价格"
  data={prices}
  min={0}
  max={900}
  step={10}
  defaultValue={[300, 700]}
  format={value => \`¥\${value}\`}
/>`;

const rulerSliderCode = `<RulerSlider
  label="身高"
  min={120}
  max={220}
  defaultValue={172}
  unit="cm"
/>`;

const rulerSliderDurationCode = `<RulerSlider
  label="专注时长"
  min={0}
  max={60}
  majorEvery={5}
  spacing={14}
  defaultValue={25}
  unit="分钟"
/>`;

const windowRangeCode = `<WindowRange
  label="访问量"
  data={visits}
  value={range}
  onValueChange={setRange}
  minSpan={6}
  format={dayLabel}
  formatSpan={span => \`\${span + 1} 天\`}
  ticks={ticks}
  live
/>`;

const lensRangeCode = `<LensRange
  label="薪资区间"
  min={40_000}
  max={160_000}
  step={1_000}
  value={band}
  onValueChange={setBand}
  presets={salaryPresets}
  format={value => \`¥\${Math.round(value / 1_000)}k\`}
  thumbLabels={["最低薪资", "最高薪资"]}
/>`;

const prices = Array.from({ length: 160 }, (_, index) =>
  80 + Math.round(Math.abs(Math.sin(index / 3.1)) * 620 + (index % 7) * 24),
);
const visits = Array.from({ length: 90 }, (_, index) =>
  Math.round(1240 + Math.sin(index / 4) * 420 + Math.cos(index / 9) * 260 + index * 6),
);
const ticks = [
  { value: 0, label: "8 月 1 日" },
  { value: 30, label: "9 月 1 日" },
  { value: 60, label: "10 月 1 日" },
  { value: 89, label: "10 月 30 日" },
];
const salaryPresets = [
  { value: 62_000, label: "入门" },
  { value: 82_000, label: "中位" },
  { value: 104_000, label: "上游" },
];
// 一组固定的报价样本，用来让注释里的两个百分比随区间实时变化。
const salaryOffers = Array.from({ length: 240 }, (_, index) => {
  const wave = Math.sin(index / 6) * 0.2 + Math.cos(index / 2.7) * 0.08;
  return Math.round(82_000 * Math.exp(wave + ((index % 13) - 6) * 0.03));
});
const dayLabel = (index: number) => `${8 + Math.floor(index / 30)} 月 ${(index % 30) + 1} 日`;

const windowSpans = [
  { id: "7d", label: "7 天", value: [83, 89] as [number, number] },
  { id: "30d", label: "30 天", value: [60, 89] as [number, number] },
  { id: "90d", label: "90 天", value: [0, 89] as [number, number] },
];

// 指标跟随所选窗口：总量取窗口内访问量之和，百分比对比紧邻的前一个等长窗口。
function windowMetrics([start, end]: [number, number]) {
  const from = Math.max(0, Math.round(start));
  const to = Math.min(visits.length - 1, Math.round(end));
  const days = Math.max(1, to - from + 1);
  const total = visits.slice(from, to + 1).reduce((sum, value) => sum + value, 0);
  const previousTo = from - 1;
  const previousFrom = previousTo - days + 1;
  const previous = previousFrom >= 0
    ? visits.slice(previousFrom, previousTo + 1).reduce((sum, value) => sum + value, 0)
    : null;
  const change = previous && previous > 0 ? ((total - previous) / previous) * 100 : null;
  return { total, days, change };
}

function WindowRangeDemo() {
  const [span, setSpan] = React.useState("30d");
  const [range, setRange] = React.useState<[number, number]>([60, 89]);
  const { total, days, change } = windowMetrics(range);

  function choose(item: { id: string; value: [number, number] }) {
    setSpan(item.id);
    setRange(item.value);
  }

  return (
    <div className="s-demo">
      <div className="s-demo-card">
        <div className="s-demo-head">
          <div className="s-demo-metric">
            <span className="s-demo-label">访问量</span>
            <span className="s-demo-total">{total.toLocaleString("en-US")}</span>
            <span className="s-demo-change" data-trend={change === null ? undefined : change >= 0 ? "up" : "down"}>
              <b>{change === null ? "—" : `${change >= 0 ? "+" : ""}${change.toFixed(1)}%`}</b>
              {change === null ? "无可比区间" : `相比前 ${days} 天`}
            </span>
          </div>
          <div className="s-demo-seg">
            {windowSpans.map((item) => (
              <button key={item.id} type="button" aria-pressed={span === item.id} onClick={() => choose(item)}>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        <WindowRange
          label="访问量"
          data={visits}
          value={range}
          onValueChange={setRange}
          minSpan={6}
          format={dayLabel}
          formatSpan={(value) => `${value + 1} 天`}
          ticks={ticks}
          live
        />
      </div>
    </div>
  );
}

function SliderRangeDemo() {
  const [range, setRange] = React.useState<[number, number]>([200, 800]);

  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <Slider
        label="价格区间"
        min={0}
        max={1000}
        step={50}
        value={range}
        onValueChange={setRange}
        marks={[
          { value: 0, label: "¥0" },
          { value: 500, label: "¥500" },
          { value: 1000, label: "¥1k" },
        ]}
        format={(value) => `¥${value}`}
      />
    </div>
  );
}

function LensRangeDemo() {
  const [band, setBand] = React.useState<[number, number]>([74_000, 96_000]);
  const [monthly, setMonthly] = React.useState(false);
  const above = Math.round((salaryOffers.filter((value) => value <= band[1]).length / salaryOffers.length) * 100);
  const covered = Math.round((salaryOffers.filter((value) => value >= band[0] && value <= band[1]).length / salaryOffers.length) * 100);

  // 切换年月只改读数的写法，定义域与预设不变，节点和滑钮因此不会移动。
  return (
    <div className="s-demo s-demo-narrow">
      <div className="s-demo-card">
        <div className="s-demo-head">
          <div className="s-demo-role">
            <h3 className="s-demo-title">高级产品设计师</h3>
            <span className="s-demo-meta">柏林，全职</span>
          </div>
          <div className="s-demo-seg">
            <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}><span>按年</span></button>
            <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}><span>按月</span></button>
          </div>
        </div>
        <LensRange
          label="薪资区间"
          min={40_000}
          max={160_000}
          step={1_000}
          value={band}
          onValueChange={setBand}
          presets={salaryPresets}
          format={(amount) => monthly
            ? `¥${Math.round(amount / 12).toLocaleString("en-US")}`
            : `¥${Math.round(amount / 1_000)}k`}
          thumbLabels={["最低薪资", "最高薪资"]}
        />
        <p className="s-demo-note">
          该区间的上限高于这一职位 <span className="s-demo-figure">{above}%</span> 的报价，并覆盖市场 <span className="s-demo-figure">{covered}%</span> 的区间。
        </p>
      </div>
    </div>
  );
}

export const slidersExamples: Record<string, Example[]> = {
  slider: [
    {
      title: "单值",
      code: sliderCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <Slider
            label="缩放"
            min={50}
            max={200}
            defaultValue={120}
            format={(value) => `${value}%`}
          />
        </div>
      ),
    },
    {
      title: "价格区间与刻度",
      code: sliderRangeCode,
      node: <SliderRangeDemo />,
    },
    {
      title: "禁用",
      code: sliderDisabledCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <Slider label="已锁定" defaultValue={40} disabled />
        </div>
      ),
    },
  ],

  "elastic-slider": [
    {
      title: "单值",
      code: elasticSliderCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <ElasticSlider
            label="亮度"
            defaultValue={65}
            format={(value) => `${value}%`}
          />
        </div>
      ),
    },
    {
      title: "带卡点",
      code: elasticSliderMarksCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <ElasticSlider
            label="强度"
            defaultValue={40}
            marks={[
              { value: 0, label: "关闭" },
              { value: 50, label: "中" },
              { value: 100, label: "满" },
            ]}
          />
        </div>
      ),
    },
  ],

  "range-histogram-slider": [
    {
      title: "价格分布区间",
      code: rangeHistogramSliderCode,
      node: (
        <div style={{ width: "100%", maxWidth: 420 }}>
          <RangeHistogramSlider
            label="价格"
            data={prices}
            min={0}
            max={900}
            step={10}
            defaultValue={[300, 700]}
            format={(value) => `¥${value}`}
          />
        </div>
      ),
    },
  ],

  "ruler-slider": [
    {
      title: "带单位的单值",
      code: rulerSliderCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <RulerSlider
            label="身高"
            min={120}
            max={220}
            defaultValue={172}
            unit="cm"
          />
        </div>
      ),
    },
    {
      title: "更密的刻度",
      code: rulerSliderDurationCode,
      node: (
        <div className="s-stack-tight" style={{ width: "100%", maxWidth: 360 }}>
          <RulerSlider
            label="专注时长"
            min={0}
            max={60}
            majorEvery={5}
            spacing={14}
            defaultValue={25}
            unit="分钟"
          />
        </div>
      ),
    },
  ],

  "window-range": [
    {
      title: "报表时间窗口",
      code: windowRangeCode,
      node: <WindowRangeDemo />,
    },
  ],

  "lens-range": [
    {
      title: "带参考值的区间",
      code: lensRangeCode,
      node: <LensRangeDemo />,
    },
  ],

};
