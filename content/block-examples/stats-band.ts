import type { BlockCodeExample } from "./types.ts";

export const statsBandExample: BlockCodeExample = {
  filename: "app/(marketing)/performance/page.tsx",
  summary: "把真实指标数组传给数据条，数字会在滚动进入视口时滚动到位，可视图表随后绘制。",
  note: "每个 stat 的 visual 可选 trend、uptime、distribution 或 map。数字为最终值，band 负责从零滚动；服务端与客户端使用固定 locale 以保证首屏一致。",
  usage: `<StatsBand
  layout="divided"
  title="Platform performance"
  description="All regions · trailing 90 days"
  stats={stats}
/>`,
  code: `"use client";

import { StatsBand } from "@/components/uiora/blocks/stats-band/stats-band";
import type { Stat } from "@/components/uiora/blocks/stats-band/stats-band.data";

const stats: Stat[] = [
  {
    value: 1240000,
    notation: "compact",
    label: "Requests per day",
    detail: "Across all regions",
    context: "Up 18% month over month",
    visual: { kind: "trend", values: [820, 910, 880, 1020, 1180, 1240] },
  },
  {
    value: 99.98,
    suffix: "%",
    decimals: 2,
    label: "Uptime",
    detail: "Trailing 90 days",
    visual: { kind: "uptime", days: [100, 100, 99.9, 100, 100, 100] },
  },
  {
    value: 42,
    suffix: " ms",
    label: "Median latency",
    detail: "p50 at the edge",
    visual: { kind: "distribution", bins: [4, 9, 18, 26, 15, 6], max: 120, marker: 55 },
  },
];

export default function PerformanceSection() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16">
      <StatsBand
        layout="divided"
        title="Platform performance"
        description="All regions · trailing 90 days"
        stats={stats}
      />
    </section>
  );
}`,
};
