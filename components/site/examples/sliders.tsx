"use client";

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

export const slidersExamples: Record<string, Example[]> = {
  slider: [
    {
      title: "单值",
      code: sliderCode,
      demo: "Single",
    },
    {
      title: "价格区间与刻度",
      code: sliderRangeCode,
      demo: "Range",
    },
    {
      title: "禁用",
      code: sliderDisabledCode,
      demo: "Disabled",
    },
  ],

  "elastic-slider": [
    {
      title: "单值",
      code: elasticSliderCode,
      demo: "Single",
    },
    {
      title: "带卡点",
      code: elasticSliderMarksCode,
      demo: "Marks",
    },
  ],

  "range-histogram-slider": [
    {
      title: "价格分布区间",
      code: rangeHistogramSliderCode,
      demo: "Distribution",
    },
  ],

  "ruler-slider": [
    {
      title: "带单位的单值",
      code: rulerSliderCode,
      demo: "Unit",
    },
    {
      title: "更密的刻度",
      code: rulerSliderDurationCode,
      demo: "Dense",
    },
  ],

  "window-range": [
    {
      title: "报表时间窗口",
      code: windowRangeCode,
      demo: "Report",
    },
  ],

  "lens-range": [
    {
      title: "带参考值的区间",
      code: lensRangeCode,
      demo: "Reference",
    },
  ],
};
