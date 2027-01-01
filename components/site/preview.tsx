"use client";

import * as React from "react";
import { Code2, Eye, Maximize2, Monitor, Scan, Smartphone, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";

import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { motionTokens } from "@/components/uiora/lib/motion-tokens";
import type { PreviewDefinition } from "@/lib/preview";
import { RemotePreview } from "./remote-preview";
import { IframePreview } from "./iframe-preview";

type PreviewMode = "fit" | "mobile";
type PreviewTab = "preview" | "code";

export function Preview({
  children,
  code,
  filename,
  note,
  block = false,
  canvas = false,
  definition,
}: {
  children?: ReactNode;
  code?: string;
  filename?: string;
  note?: string;
  block?: boolean;
  canvas?: boolean;
  definition?: PreviewDefinition;
}) {
  if (definition) {
    return <PreviewShell key={`${definition.slug}/${definition.demo}`} code={code} filename={filename} note={note} definition={definition} />;
  }

  if (canvas) {
    return (
      <div className="s-preview-chart s-chart-canvas">
        <div className="s-demo-canvas">{children}</div>
      </div>
    );
  }

  return (
    <div className={block ? "s-preview s-preview-block" : "s-preview"}>
      {children}
    </div>
  );
}

function selectByKey(event: React.KeyboardEvent<HTMLDivElement>) {
  const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
  const index = buttons.indexOf(event.target as HTMLButtonElement);
  if (index === -1) return;
  const vertical = event.currentTarget.getAttribute("role") === "radiogroup";
  const next = event.key === "ArrowRight" || (vertical && event.key === "ArrowDown");
  const previous = event.key === "ArrowLeft" || (vertical && event.key === "ArrowUp");
  if (!next && !previous && event.key !== "Home" && event.key !== "End") return;
  event.preventDefault();
  const target = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1
    : (index + (next ? 1 : -1) + buttons.length) % buttons.length;
  buttons[target].focus();
  buttons[target].click();
}

function ScreenStage({ definition, mobile }: { definition: PreviewDefinition; mobile: boolean }) {
  const viewport = React.useRef<HTMLDivElement>(null);
  const width = mobile ? 390 : 1440;
  const height = mobile ? 844 : 900;
  React.useLayoutEffect(() => {
    const node = viewport.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const scale = Math.min(1, entry.contentRect.width / width, entry.contentRect.height / height);
      node.style.setProperty("--device-scale", String(scale));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [width, height]);

  return (
    <div className={mobile ? "s-preview-phone" : "s-preview-desktop"}>
      <div className="s-device-viewport" ref={viewport} style={{ aspectRatio: `${width} / ${height}` }}>
        <div className="s-device-content" style={{ width, height }}>
          <IframePreview definition={definition} />
        </div>
      </div>
    </div>
  );
}

function PreviewContent({ definition, mode, fullscreen = false }: {
  definition: PreviewDefinition;
  mode: PreviewMode;
  fullscreen?: boolean;
}) {
  const t = useTranslations("preview");
  const { strategy, slug, demo, preview, canvas } = definition;
  if (mode === "mobile" || (!fullscreen && strategy === "screen")) {
    return <ScreenStage key={mode} definition={definition} mobile={mode === "mobile"} />;
  }
  if (fullscreen || strategy === "isolated") {
    return <IframePreview definition={definition} autoHeight={!fullscreen} />;
  }
  return (
    <div className={canvas ? "s-preview-fit s-chart-canvas" : "s-preview-fit"}>
      <RemotePreview
        entry={slug}
        demo={demo}
        preview={preview}
        labels={{
          loading: t("loading"),
          failed: t("failed"),
          timeout: t("timeout"),
          missingDemo: (missing) => t("missingDemo", { demo: missing }),
          missingEntry: t("missingEntry"),
          retry: t("retry"),
        }}
      />
    </div>
  );
}

function FullscreenPreview({ definition, mode, onClose }: {
  definition: PreviewDefinition;
  mode: PreviewMode;
  onClose: () => void;
}) {
  const t = useTranslations("preview");
  const dialog = React.useRef<HTMLDialogElement>(null);
  React.useLayoutEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={t("fullscreenTitle", { title: definition.title })}
      className="s-preview-dialog"
      onClose={onClose}
    >
      <div className="s-preview-panel-head">
        <span className="s-preview-panel-title">{definition.title}</span>
        <button
          type="button"
          className="s-preview-close"
          aria-label={t("closeFullscreen")}
          onClick={() => dialog.current?.close()}
        >
          <X aria-hidden="true" size={16} strokeWidth={1.8} />
        </button>
      </div>
      <div className="s-preview-dialog-body">
        <PreviewContent definition={definition} mode={mode} fullscreen />
      </div>
    </dialog>
  );
}

function PreviewShell({ code, filename, note, definition }: {
  code?: string;
  filename?: string;
  note?: string;
  definition: PreviewDefinition;
}) {
  const t = useTranslations("preview");
  const expand = React.useRef<HTMLButtonElement>(null);
  const desktop = definition.strategy === "screen";
  const FitIcon = desktop ? Monitor : Scan;
  const panelId = React.useId();
  const reduced = useReducedMotion();
  const transition = reduced ? { duration: 0 } : motionTokens.spring.morph;
  const tabIndicator = (
    <motion.i className="s-view-indicator" layoutId={`${panelId}-tab`} transition={transition} />
  );
  const modeIndicator = (
    <motion.span className="s-shell-highlight" layoutId={`${panelId}-mode`} transition={transition} />
  );
  const [tab, setTab] = React.useState<PreviewTab>("preview");
  const [mode, setMode] = React.useState<PreviewMode>("fit");
  const [fullscreen, setFullscreen] = React.useState(false);

  return (
    <section className="s-preview-section" data-strategy={definition.strategy}
      data-component={definition.slug}
      data-fit-canvas={definition.shell && definition.canvas ? "" : undefined}
      aria-label={t("preview")}
    >
      <div className="s-view-bar">
        <div
          className="s-view-tabs"
          role="tablist"
          aria-label={t("preview")}
          onKeyDown={selectByKey}
        >
          <button
            type="button"
            role="tab"
            id={`${panelId}-preview`}
            aria-controls={panelId}
            tabIndex={tab === "preview" ? 0 : -1}
            aria-selected={tab === "preview"}
            onClick={() => setTab("preview")}
          >
            <span>
              <Eye aria-hidden="true" size={14} strokeWidth={1.8} />
              {t("preview")}
            </span>
            {tab === "preview" ? tabIndicator : null}
          </button>
          <button
            type="button"
            role="tab"
            id={`${panelId}-code`}
            aria-controls={panelId}
            tabIndex={tab === "code" ? 0 : -1}
            aria-selected={tab === "code"}
            onClick={() => setTab("code")}
          >
            <span>
              <Code2 aria-hidden="true" size={14} strokeWidth={1.8} />
              {t("code")}
            </span>
            {tab === "code" ? tabIndicator : null}
          </button>
        </div>

        {tab === "preview" && (
          <div className="s-view-tools">
            {definition.strategy === "isolated" ? (
              <span className="s-view-hint">{t("liveKeyboard")}</span>
            ) : null}
            <div className="s-shell-tools">
              <div
                className="s-shell-switch"
                role="radiogroup"
                aria-label={t("previewSize")}
                onKeyDown={selectByKey}
              >
                {/* biome-ignore lint/a11y/useSemanticElements: 预览尺寸切换保持 ARIA radio 语义，与控件一致 */}
                <button
                  type="button"
                  role="radio"
                  tabIndex={mode === "fit" ? 0 : -1}
                  aria-checked={mode === "fit"}
                  aria-label={desktop ? t("desktop") : t("fit")}
                  title={desktop ? t("desktop") : t("fit")}
                  className="s-shell-option"
                  onClick={() => setMode("fit")}
                >
                  {mode === "fit" ? modeIndicator : null}
                  <FitIcon aria-hidden="true" size={14} strokeWidth={1.8} />
                </button>
                {/* biome-ignore lint/a11y/useSemanticElements: 预览尺寸切换保持 ARIA radio 语义，与控件一致 */}
                <button
                  type="button"
                  role="radio"
                  tabIndex={mode === "mobile" ? 0 : -1}
                  aria-checked={mode === "mobile"}
                  aria-label={t("mobile")}
                  title={t("mobile")}
                  className="s-shell-option"
                  onClick={() => setMode("mobile")}
                >
                  {mode === "mobile" ? modeIndicator : null}
                  <Smartphone aria-hidden="true" size={14} strokeWidth={1.8} />
                </button>
              </div>
              <button
                type="button"
                ref={expand}
                aria-haspopup="dialog"
                className="s-shell-expand"
                aria-label={t("fullscreen")}
                title={t("fullscreen")}
                onClick={() => setFullscreen(true)}
              >
                <Maximize2 aria-hidden="true" size={14} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        )}
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={`${panelId}-${tab}`}>
        {tab === "code" && (
          <div className="s-preview-code">
            <CodeBlock code={code ?? ""} language="tsx" filename={filename ?? "usage.tsx"} />
            {note ? <p className="s-small">{note}</p> : null}
          </div>
        )}
        <div hidden={tab !== "preview"}>
          <div className="s-preview-canvas" data-mode={mode}>
            <PreviewContent definition={definition} mode={mode} />
          </div>
        </div>
      </div>
      {fullscreen && (
        <FullscreenPreview definition={definition} mode={mode} onClose={() => {
          setFullscreen(false);
          expand.current?.focus({ preventScroll: true });
        }} />
      )}
    </section>
  );
}
