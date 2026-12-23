"use client";

import type { Example } from "./types";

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

const beeswarmCode = `<section className="s-demo-card s-demo-card-beeswarm" aria-labelledby={titleId}>
  <div className="s-demo-heading">
    <h3 id={titleId} className="s-demo-title">Customers</h3>
    <p className="s-demo-meta">Every active account, grouped by plan or region.</p>
  </div>
  <div className="s-demo-controls">
    <SegmentedControl label="Metric" options={metricOptions} value={metric} onValueChange={setMetric} />
    <SegmentedControl label="Grouping" options={groupOptions} value={group} onValueChange={setGroup} />
  </div>
  <Beeswarm
    data={customers}
    metrics={metrics}
    metric={metric}
    categories={categories}
    groupBy={group === "all" ? null : group}
    groupOrder={{
      plan: ["Starter", "Growth", "Scale"],
      region: ["North America", "Europe", "Asia Pacific"],
    }}
    label={\`Customers by \${metricDefinition?.label ?? "MRR"}\`}
    summarize={(items, brushed) =>
      brushed
        ? \`\${items.length} accounts selected · \${usd.format(items.reduce((sum, item) => sum + item.values.mrr, 0))} MRR\`
        : \`\${items.length} accounts · \${usd.format(items.reduce((sum, item) => sum + item.values.mrr, 0))} MRR\`
    }
  />
</section>`;

const chordDiagramCode = `<section className="s-demo-card s-demo-card-chord" aria-labelledby={titleId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={titleId} className="s-demo-title">Team handoffs</h3>
      <p className="s-demo-meta">Cross-team work routed through the quarter.</p>
    </div>
    <SegmentedControl
      label="Quarter"
      options={periodOptions}
      value={period}
      onValueChange={(value) => setPeriod(value as "q2" | "q3")}
    />
  </div>
  <ChordDiagram
    groups={groups}
    matrix={matrices[period]}
    categories={categories}
    label={\`Team handoffs, \${period.toUpperCase()}\`}
    formatValue={(value) => \`\${handoffs.format(value)} handoffs\`}
    defaultActive="product"
    legend
  />
</section>`;

const funnelChartCode = `<section className="s-demo-card s-demo-card-funnel" aria-labelledby={titleId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={titleId} className="s-demo-title">Checkout funnel</h3>
      <p className="s-demo-meta">
        {number.format(totalPurchased)} purchases · {conversion.toFixed(1)}% conversion
      </p>
    </div>
    <SegmentedControl
      label="Audience"
      options={audienceOptions}
      value={audience}
      onValueChange={setAudience}
    />
  </div>
  <div className="s-demo-controls s-demo-controls-tight">
    <div className="s-demo-seg">
      <button type="button" aria-pressed={flow} onClick={() => setFlow((value) => !value)}>
        Flow
      </button>
    </div>
  </div>
  <FunnelChart
    stages={stages}
    segments={segments}
    label="Checkout funnel"
    unit="sessions"
    view={view}
    flow={flow}
    formatValue={(value) => number.format(value)}
  />
</section>`;

const raceBarChartCode = `<section className="s-demo-card s-demo-card-race" aria-labelledby={titleId}>
  <div className="s-demo-heading">
    <h3 id={titleId} className="s-demo-title">Revenue by product</h3>
    <p className="s-demo-meta">Monthly recurring revenue · January to August</p>
  </div>
  <RaceBarChart
    items={items}
    frames={frames}
    groups={groups}
    label="Revenue by product"
    formatValue={(value) => usd.format(value)}
    formatTick={(value) => usd.format(value)}
    bars={6}
    defaultFrame={6}
    frameDuration={1500}
    autoPlay
    loop
  />
</section>`;

const radarChartCode = `<section className="s-demo-card s-demo-card-radar" aria-labelledby={titleId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={titleId} className="s-demo-title">Compare Lisbon with</h3>
      <p className="s-demo-meta">Normalized livability scores, 0–100</p>
    </div>
    <SegmentedControl
      label="Comparison city"
      options={comparisonOptions}
      value={comparison}
      onValueChange={setComparison}
    />
  </div>
  <RadarChart
    axes={axes}
    series={series}
    label={\`Lisbon compared with \${series[1]?.label ?? "another city"}\`}
    max={100}
    legend
    formatValue={(value) => \`\${Math.round(value)} / 100\`}
  />
</section>`;

const realtimeStreamCode = `<section className="s-demo-card s-demo-card-realtime" aria-labelledby={titleId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={titleId} className="s-demo-title">Checkout API</h3>
      <p className="s-demo-meta">p95 latency · production</p>
    </div>
    <div className="s-demo-readout">
      <strong>{latest ? \`\${Math.round(latest.value)} ms\` : "—"}</strong>
      <span>{latest?.anomaly ? "Spike detected" : "Within range"}</span>
    </div>
  </div>
  <RealtimeStream
    points={points}
    label="Checkout API p95 latency"
    unit="ms"
    windowMs={60000}
    interval={INTERVAL}
    height={196}
    min={80}
    max={420}
    pauseOnHover
    formatValue={(value) => \`\${Math.round(value)} ms\`}
    formatTime={(timestamp) =>
      new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(timestamp)
    }
  />
</section>`;

const sankeyFlowCode = `<section className="s-demo-card s-demo-card-sankey" aria-labelledby={titleId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={titleId} className="s-demo-title">Signup journey</h3>
      <p className="s-demo-meta">{visitors} visitors · {period.toUpperCase()}</p>
    </div>
    <SegmentedControl
      label="Quarter"
      options={periodOptions}
      value={period}
      onValueChange={(value) => setPeriod(value as "q2" | "q3")}
    />
  </div>
  <SankeyFlow
    nodes={journey.nodes}
    links={journey.links}
    columns={columns}
    label={\`Signup journey, \${period.toUpperCase()}\`}
    unit="visitors"
    totalLabel="all visitors"
    height={390}
    formatValue={(value) => number.format(value)}
    particleToggle
  />
</section>`;

const sunburstCode = `<section className="s-demo-card s-demo-card-sunburst" aria-labelledby={titleId}>
  <div className="s-demo-top">
    <div className="s-demo-heading">
      <h3 id={titleId} className="s-demo-title">Cloud spend</h3>
      <p className="s-demo-meta">By service and account · {period.toUpperCase()}</p>
    </div>
    <SegmentedControl
      label="Month"
      options={periodOptions}
      value={period}
      onValueChange={(value) => setPeriod(value as "aug" | "sep")}
    />
  </div>
  <Sunburst
    data={spend[period]}
    label={\`Cloud spend, \${period.toUpperCase()}\`}
    depth={3}
    size={380}
    defaultFocus="cloud"
    formatValue={(value) => currency.format(value)}
    legend
  />
</section>`;

export const chartsExamples: Record<string, Example[]> = {
  "line-chart": [
    { title: "注册趋势", code: lineChartCode, demo: "TrialSignups", canvas: true },
  ],
  "bar-chart": [
    { title: "一周活跃分钟", code: barChartCode, demo: "ActiveMinutes", canvas: true },
  ],
  sparkline: [
    { title: "日活趋势", code: sparklineCode, demo: "DailyActiveUsers", canvas: true },
  ],
  "donut-chart": [
    { title: "访问来源", code: donutChartCode, demo: "VisitsBySource", canvas: true },
  ],
  streamgraph: [
    {
      title: "工单主题",
      code: streamgraphCode,
      demo: "SupportTickets",
      canvas: true,
    },
  ],
  "brush-chart": [
    { title: "日活区间", code: brushChartCode, demo: "DailyActiveUsersBrush", canvas: true },
  ],
  "waffle-chart": [
    { title: "发电结构", code: waffleChartCode, demo: "ElectricityGeneration", canvas: true },
  ],
  "slope-chart": [
    { title: "渠道转化", code: slopeChartCode, demo: "ConversionByChannel", canvas: true },
  ],
  gauge: [
    { title: "工作区健康度", code: gaugeCode, demo: "WorkspaceHealth", canvas: true },
  ],
  "activity-heatmap": [
    {
      title: "贡献日历",
      code: activityHeatmapCode,
      demo: "ContributionCalendar",
      canvas: true,
    },
  ],
  "animated-counter": [
    {
      title: "累计响应数",
      code: animatedCounterCode,
      demo: "TotalResponses",
      canvas: true,
    },
  ],
  ridgeline: [
    { title: "每日最高气温", code: ridgelineCode, demo: "DailyHighs", canvas: true },
  ],
  treemap: [
    { title: "业务结构", code: treemapCode, demo: "BookOfBusiness", canvas: true },
  ],
  "split-bar": [
    { title: "流量来源", code: splitBarCode, demo: "TrafficSources", canvas: true },
  ],
  beeswarm: [
    { title: "客户分布", code: beeswarmCode, demo: "CustomerSpread", canvas: true },
  ],
  "chord-diagram": [
    { title: "团队协作流向", code: chordDiagramCode, demo: "TeamHandoffs", canvas: true },
  ],
  "funnel-chart": [
    { title: "结账漏斗", code: funnelChartCode, demo: "CheckoutFunnel", canvas: true },
  ],
  "race-bar-chart": [
    { title: "产品收入排名", code: raceBarChartCode, demo: "RevenueByProduct", canvas: true },
  ],
  "radar-chart": [
    { title: "城市宜居对比", code: radarChartCode, demo: "CityCompare", canvas: true },
  ],
  "realtime-stream": [
    { title: "结账接口延迟", code: realtimeStreamCode, demo: "CheckoutApi", canvas: true },
  ],
  "sankey-flow": [
    { title: "注册旅程", code: sankeyFlowCode, demo: "SignupJourney", canvas: true },
  ],
  sunburst: [
    { title: "云支出结构", code: sunburstCode, demo: "CloudSpend", canvas: true },
  ],
};
