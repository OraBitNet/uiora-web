"use client";

import { useState } from "react";
import { ArrowUpRight, ChartSpline } from "lucide-react";
import Link from "next/link";
import { LineChart } from "@/components/uiora/line-chart/line-chart";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";
import { Switch } from "@/components/uiora/switch/switch";
import { AccentPicker } from "./accent-picker";
import { InstallCommand } from "./code-block";

const visits = [
  325, 418, 375, 530, 610, 452, 498, 640, 520, 645,
  775, 710, 820, 676, 615, 753, 842, 730, 915, 980,
  875, 820, 912, 1190, 1050, 1240, 1180, 1360, 1235, 1480,
];

const ranges = [7, 14, 30].map((days) => ({
  value: String(days),
  label: `${days} 天`,
  data: visits.slice(-days).map((value, index) => {
    const date = `6 月 ${visits.length - days + index + 1} 日`;
    return { key: date, label: date, axisLabel: date, values: { visits: value } };
  }),
}));

const curves = [
  { value: "smooth", label: "平滑" },
  { value: "linear", label: "折线" },
];

interface HomePlaygroundProps {
  title: string;
  href: string;
  command: string;
}

export function HomePlayground({ title, href, command }: HomePlaygroundProps) {
  const [period, setPeriod] = useState("30");
  const [curve, setCurve] = useState("smooth");
  const [area, setArea] = useState(true);
  const { data } = ranges.find((range) => range.value === period) ?? ranges[0];
  const total = data.reduce((sum, day) => sum + day.values.visits, 0);

  return (
    <section className="s-playground" aria-label="折线图交互预览" data-preview-prefetch="off">
      <div className="s-playground-plot">
        <div className="s-playground-metrics">
          <div>
            <h2>访问量</h2>
            <strong aria-live="polite">{total.toLocaleString("zh-CN")}</strong>
          </div>
          <SegmentedControl label="统计周期" options={ranges} value={period} onValueChange={setPeriod} />
        </div>
        <LineChart
          label="每日访问量"
          categoryLabel="日期"
          data={data}
          series={[{ key: "visits", label: "访问量", area }]}
          curve={curve === "smooth" ? "smooth" : "linear"}
          height={175}
        />
      </div>
      <div className="s-playground-config">
        <Link href={href} prefetch={false} className="s-playground-link">
          <ChartSpline aria-hidden="true" size={18} />
          {title}
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
        <div className="s-playground-setting">
          <span>曲线</span>
          <SegmentedControl label="曲线" options={curves} value={curve} onValueChange={setCurve} />
        </div>
        <div className="s-playground-setting">
          <span>区域填充</span>
          <Switch aria-label="区域填充" checked={area} onCheckedChange={setArea} />
        </div>
        <div className="s-playground-colors">
          <span>全站强调色</span>
          <AccentPicker compact />
        </div>
      </div>
      <InstallCommand command={command} />
    </section>
  );
}
