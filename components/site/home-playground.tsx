"use client";

import { useState } from "react";
import { ArrowUpRight, ChartSpline } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "use-intl";
import { LineChart } from "@/components/uiora/line-chart/line-chart";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";
import { Switch } from "@/components/uiora/switch/switch";
import { AccentPicker } from "./accent-picker";
import { InstallCommand } from "./code-block";
import { isLocale } from "@/lib/i18n/config";

const visits = [
  325, 418, 375, 530, 610, 452, 498, 640, 520, 645,
  775, 710, 820, 676, 615, 753, 842, 730, 915, 980,
  875, 820, 912, 1190, 1050, 1240, 1180, 1360, 1235, 1480,
];

interface HomePlaygroundProps {
  title: string;
  href: string;
  command: string;
}

export function HomePlayground({ title, href, command }: HomePlaygroundProps) {
  const activeLocale = useLocale();
  const locale = isLocale(activeLocale) ? activeLocale : "en";
  const t = useTranslations("playground");
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const rangeStart = new Date(Date.UTC(2025, 5, 1));
  const ranges = [7, 14, 30].map((days) => ({
    value: String(days),
    label: t("days", { days }),
    data: visits.slice(-days).map((value, index) => {
      const date = new Date(rangeStart);
      date.setUTCDate(date.getUTCDate() + visits.length - days + index);
      const label = dateFormatter.format(date);
      return { key: label, label, axisLabel: label, values: { visits: value } };
    }),
  }));
  const curves = [
    { value: "smooth", label: t("smooth") },
    { value: "linear", label: t("linear") },
  ];
  const [period, setPeriod] = useState("30");
  const [curve, setCurve] = useState("smooth");
  const [area, setArea] = useState(true);
  const { data } = ranges.find((range) => range.value === period) ?? ranges[0];
  const total = data.reduce((sum, day) => sum + day.values.visits, 0);

  return (
    <section
      className="s-playground"
      aria-label={t("previewLabel")}
      data-preview-prefetch="off"
    >
      <div className="s-playground-plot">
        <div className="s-playground-metrics">
          <div>
            <h2>{t("visits")}</h2>
            <strong aria-live="polite">{total.toLocaleString(locale)}</strong>
          </div>
          <SegmentedControl
            label={t("period")}
            options={ranges}
            value={period}
            onValueChange={setPeriod}
          />
        </div>
        <LineChart
          label={t("dailyVisits")}
          categoryLabel={t("date")}
          data={data}
          series={[{ key: "visits", label: t("visits"), area }]}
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
          <span>{t("curve")}</span>
          <SegmentedControl
            label={t("curve")}
            options={curves}
            value={curve}
            onValueChange={setCurve}
          />
        </div>
        <div className="s-playground-setting">
          <span>{t("area")}</span>
          <Switch
            aria-label={t("area")}
            checked={area}
            onCheckedChange={setArea}
          />
        </div>
        <div className="s-playground-colors">
          <span>{t("accent")}</span>
          <AccentPicker compact />
        </div>
      </div>
      <InstallCommand command={command} />
    </section>
  );
}
