"use client";

import * as React from "react";
import { Check, FolderSync, Plus, RotateCcw, Sparkles } from "lucide-react";

import { InViewTitle, type InViewTitleVariant } from "@/components/uiora/in-view-title/in-view-title";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";
import { TextMorph } from "@/components/uiora/text-morph/text-morph";
import { TextReveal } from "@/components/uiora/text-reveal/text-reveal";
import { TextShimmer } from "@/components/uiora/text-shimmer/text-shimmer";
import { WaveText, type WaveTextVariant } from "@/components/uiora/wave-text/wave-text";

import type { Example } from "./types";

const inViewVariants: { value: InViewTitleVariant; label: string }[] = [
  { value: "blur", label: "Blur" },
  { value: "word", label: "Words" },
  { value: "line", label: "Lines" },
  { value: "tracking", label: "Tracking" },
  { value: "wipe", label: "Wipe" },
];

const inViewNotes: Record<InViewTitleVariant, string> = {
  blur: "Words sharpen into place one after another.",
  word: "Each word rises out of its own line.",
  line: "Whole lines lift into view from top to bottom.",
  tracking: "Letters open from tight spacing to their resting rhythm.",
  wipe: "The title is uncovered from left to right.",
};

const motions: { value: WaveTextVariant; label: string }[] = [
  { value: "wave", label: "Wave" },
  { value: "bounce", label: "Bounce" },
  { value: "scatter", label: "Scatter" },
];

function InViewTitleDemo() {
  const [variant, setVariant] = React.useState<InViewTitleVariant>("blur");
  const [run, setRun] = React.useState(0);

  return (
    <div className="s-text-demo s-text-demo-inview">
      <div className="s-text-demo-inview-stage">
        <InViewTitle key={`${variant}-${run}`} as="h3" variant={variant} text="Make progress visible" />
      </div>

      <p className="s-text-demo-inview-note">
        {inViewVariants.map(item => (
          <span key={item.value} className="s-text-demo-inview-reserve" aria-hidden="true">
            {inViewNotes[item.value]}
          </span>
        ))}
        <span key={variant} className="s-text-demo-inview-noteText">
          {inViewNotes[variant]}
        </span>
      </p>

      <div className="s-text-demo-controls s-text-demo-inview-controls">
        <SegmentedControl
          className="s-text-demo-inview-choices"
          label="Title animation"
          options={inViewVariants}
          value={variant}
          onValueChange={value => setVariant(value as InViewTitleVariant)}
        />
        <button type="button" className="s-text-demo-action" onClick={() => setRun(value => value + 1)}>
          <RotateCcw aria-hidden />
          Replay
        </button>
      </div>
    </div>
  );
}

function TextRevealDemo() {
  const [run, setRun] = React.useState(0);

  return (
    <div className="s-text-demo s-text-demo-reveal">
      <div className="s-text-demo-reveal-copy">
        <TextReveal
          key={`title-${run}`}
          as="h3"
          className="s-text-demo-reveal-title"
          text="Small details make every interaction feel considered"
        />
        <TextReveal
          key={`lead-${run}`}
          as="p"
          className="s-text-demo-reveal-lead"
          delay={0.32}
          text="Each word rises out of its line and sharpens as it lands, once, when the title appears."
        />
      </div>
      <button type="button" className="s-text-demo-action" onClick={() => setRun(value => value + 1)}>
        <RotateCcw aria-hidden />
        Replay
      </button>
    </div>
  );
}

const morphStatuses = ["Publish", "Publishing", "Published"];

function TextMorphDemo() {
  const [status, setStatus] = React.useState(0);
  const [following, setFollowing] = React.useState(false);

  return (
    <div className="s-text-demo s-text-demo-morph">
      <TextMorph as="p" className="s-text-demo-morph-display">
        {morphStatuses[status]}
      </TextMorph>

      <div className="s-text-demo-morph-controls">
        <button
          type="button"
          className="s-text-demo-action"
          onClick={() => setStatus(value => (value + 1) % morphStatuses.length)}
        >
          Next status
        </button>
        <button
          type="button"
          className="s-text-demo-chip"
          data-following={following}
          onClick={() => setFollowing(value => !value)}
        >
          <span className="s-text-demo-chip-icon" aria-hidden="true">
            {following ? <Check size={15} /> : <Plus size={15} />}
          </span>
          <TextMorph>{following ? "Following" : "Follow"}</TextMorph>
        </button>
      </div>
    </div>
  );
}

function TextShimmerDemo() {
  const [busy, setBusy] = React.useState(true);

  return (
    <div className="s-text-demo s-text-demo-shimmer">
      <div className="s-text-demo-shimmer-panel">
        <div className="s-text-demo-shimmer-summary">
          <span
            className={busy ? "s-text-demo-shimmer-icon" : "s-text-demo-shimmer-icon s-text-demo-shimmer-iconDone"}
            aria-hidden="true"
          >
            {busy ? <Sparkles size={18} /> : <Check size={18} />}
          </span>
          <div className="s-text-demo-shimmer-copy">
            <TextShimmer className="s-text-demo-shimmer-title" as="p" active={busy}>
              {busy ? "Generating summary" : "Summary ready"}
            </TextShimmer>
            <p className="s-text-demo-shimmer-meta">Q3 planning notes · 18 pages</p>
          </div>
        </div>

        <div className="s-text-demo-shimmer-row">
          <span
            className={busy ? "s-text-demo-shimmer-rowIcon" : "s-text-demo-shimmer-rowIcon s-text-demo-shimmer-iconDone"}
            aria-hidden="true"
          >
            {busy ? <FolderSync size={16} /> : <Check size={16} />}
          </span>
          <span className="s-text-demo-shimmer-rowLabel">{busy ? "Syncing 24 files" : "24 files synced"}</span>
          <span className="s-text-demo-shimmer-rowMeta">Brand assets</span>
        </div>
      </div>

      <button
        type="button"
        className="s-text-demo-action s-text-demo-shimmer-action"
        onClick={() => setBusy(value => !value)}
      >
        {busy ? "Finish" : "Start again"}
      </button>
      <p className="s-text-demo-sr" aria-live="polite">
        {busy ? "" : "Summary ready. 24 files synced."}
      </p>
    </div>
  );
}

function WaveTextDemo() {
  const [variant, setVariant] = React.useState<WaveTextVariant>("wave");

  return (
    <div className="s-text-demo s-text-demo-wave">
      <WaveText as="p" variant={variant} className="s-text-demo-wave-title">
        Ride the wave
      </WaveText>
      <SegmentedControl
        className="s-text-demo-wave-seg"
        label="Motion"
        options={motions}
        value={variant}
        onValueChange={value => setVariant(value as WaveTextVariant)}
      />
    </div>
  );
}

const inViewTitleCode = `const [variant, setVariant] = React.useState<InViewTitleVariant>("blur");
const [run, setRun] = React.useState(0);

const inViewVariants: { value: InViewTitleVariant; label: string }[] = [
  { value: "blur", label: "Blur" },
  { value: "word", label: "Words" },
  { value: "line", label: "Lines" },
  { value: "tracking", label: "Tracking" },
  { value: "wipe", label: "Wipe" },
];

const inViewNotes: Record<InViewTitleVariant, string> = {
  blur: "Words sharpen into place one after another.",
  word: "Each word rises out of its own line.",
  line: "Whole lines lift into view from top to bottom.",
  tracking: "Letters open from tight spacing to their resting rhythm.",
  wipe: "The title is uncovered from left to right.",
};

<div className="s-text-demo s-text-demo-inview">
  <div className="s-text-demo-inview-stage">
    <InViewTitle key={\`\${variant}-\${run}\`} as="h3" variant={variant} text="Make progress visible" />
  </div>

  <p className="s-text-demo-inview-note">
    {inViewVariants.map(item => (
      <span key={item.value} className="s-text-demo-inview-reserve" aria-hidden="true">
        {inViewNotes[item.value]}
      </span>
    ))}
    <span key={variant} className="s-text-demo-inview-noteText">
      {inViewNotes[variant]}
    </span>
  </p>

  <div className="s-text-demo-controls s-text-demo-inview-controls">
    <SegmentedControl
      className="s-text-demo-inview-choices"
      label="Title animation"
      options={inViewVariants}
      value={variant}
      onValueChange={value => setVariant(value as InViewTitleVariant)}
    />
    <button type="button" className="s-text-demo-action" onClick={() => setRun(value => value + 1)}>
      <RotateCcw aria-hidden />
      Replay
    </button>
  </div>
</div>`;

const textRevealCode = `const [run, setRun] = React.useState(0);

<div className="s-text-demo s-text-demo-reveal">
  <div className="s-text-demo-reveal-copy">
    <TextReveal
      key={\`title-\${run}\`}
      as="h3"
      className="s-text-demo-reveal-title"
      text="Small details make every interaction feel considered"
    />
    <TextReveal
      key={\`lead-\${run}\`}
      as="p"
      className="s-text-demo-reveal-lead"
      delay={0.32}
      text="Each word rises out of its line and sharpens as it lands, once, when the title appears."
    />
  </div>
  <button type="button" className="s-text-demo-action" onClick={() => setRun(value => value + 1)}>
    <RotateCcw aria-hidden />
    Replay
  </button>
</div>`;

const textMorphCode = `const morphStatuses = ["Publish", "Publishing", "Published"];
const [status, setStatus] = React.useState(0);
const [following, setFollowing] = React.useState(false);

<div className="s-text-demo s-text-demo-morph">
  <TextMorph as="p" className="s-text-demo-morph-display">
    {morphStatuses[status]}
  </TextMorph>

  <div className="s-text-demo-morph-controls">
    <button
      type="button"
      className="s-text-demo-action"
      onClick={() => setStatus(value => (value + 1) % morphStatuses.length)}
    >
      Next status
    </button>
    <button
      type="button"
      className="s-text-demo-chip"
      data-following={following}
      onClick={() => setFollowing(value => !value)}
    >
      <span className="s-text-demo-chip-icon" aria-hidden="true">
        {following ? <Check size={15} /> : <Plus size={15} />}
      </span>
      <TextMorph>{following ? "Following" : "Follow"}</TextMorph>
    </button>
  </div>
</div>`;

const textShimmerCode = `const [busy, setBusy] = React.useState(true);

<div className="s-text-demo s-text-demo-shimmer">
  <div className="s-text-demo-shimmer-panel">
    <div className="s-text-demo-shimmer-summary">
      <span
        className={busy ? "s-text-demo-shimmer-icon" : "s-text-demo-shimmer-icon s-text-demo-shimmer-iconDone"}
        aria-hidden="true"
      >
        {busy ? <Sparkles size={18} /> : <Check size={18} />}
      </span>
      <div className="s-text-demo-shimmer-copy">
        <TextShimmer className="s-text-demo-shimmer-title" as="p" active={busy}>
          {busy ? "Generating summary" : "Summary ready"}
        </TextShimmer>
        <p className="s-text-demo-shimmer-meta">Q3 planning notes · 18 pages</p>
      </div>
    </div>

    <div className="s-text-demo-shimmer-row">
      <span
        className={busy ? "s-text-demo-shimmer-rowIcon" : "s-text-demo-shimmer-rowIcon s-text-demo-shimmer-iconDone"}
        aria-hidden="true"
      >
        {busy ? <FolderSync size={16} /> : <Check size={16} />}
      </span>
      <span className="s-text-demo-shimmer-rowLabel">{busy ? "Syncing 24 files" : "24 files synced"}</span>
      <span className="s-text-demo-shimmer-rowMeta">Brand assets</span>
    </div>
  </div>

  <button type="button" className="s-text-demo-action s-text-demo-shimmer-action" onClick={() => setBusy(value => !value)}>
    {busy ? "Finish" : "Start again"}
  </button>
  <p className="s-text-demo-sr" aria-live="polite">
    {busy ? "" : "Summary ready. 24 files synced."}
  </p>
</div>`;

const waveTextCode = `const [variant, setVariant] = React.useState<WaveTextVariant>("wave");

const motions: { value: WaveTextVariant; label: string }[] = [
  { value: "wave", label: "Wave" },
  { value: "bounce", label: "Bounce" },
  { value: "scatter", label: "Scatter" },
];

<div className="s-text-demo s-text-demo-wave">
  <WaveText as="p" variant={variant} className="s-text-demo-wave-title">
    Ride the wave
  </WaveText>
  <SegmentedControl
    className="s-text-demo-wave-seg"
    label="Motion"
    options={motions}
    value={variant}
    onValueChange={value => setVariant(value as WaveTextVariant)}
  />
</div>`;

export const textEffectsExamples: Record<string, Example[]> = {
  "in-view-title": [
    {
      title: "Reveal a heading as the section scrolls in",
      shell: true,
      node: <InViewTitleDemo />,
      code: inViewTitleCode,
    },
  ],
  "text-reveal": [
    {
      title: "Reveal a headline on mount",
      shell: true,
      node: <TextRevealDemo />,
      code: textRevealCode,
    },
  ],
  "text-morph": [
    {
      title: "Morph a status label in place",
      shell: true,
      node: <TextMorphDemo />,
      code: textMorphCode,
    },
  ],
  "text-shimmer": [
    {
      title: "Show work in progress",
      shell: true,
      node: <TextShimmerDemo />,
      code: textShimmerCode,
    },
  ],
  "wave-text": [
    {
      title: "Set a heading in motion",
      shell: true,
      node: <WaveTextDemo />,
      code: waveTextCode,
    },
  ],
};