"use client";

import * as React from "react";
import { CodeXml, Eye, Maximize2, Scan, Smartphone, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { motionTokens } from "@/components/uiora/lib/motion-tokens";
import { IframePreview, type IframePreviewProps } from "./iframe-preview";

type PreviewMode = "fit" | "mobile";
type PreviewTab = "preview" | "code";

export function Preview({
  children,
  code,
  filename,
  note,
  block = false,
  canvas = false,
  shell = false,
  frame,
}: {
  children: ReactNode;
  code?: string;
  filename?: string;
  note?: string;
  block?: boolean;
  canvas?: boolean;
  shell?: boolean;
  frame?: IframePreviewProps;
}) {
  if (shell) {
    return (
      <PreviewShell code={code} filename={filename} note={note} canvas={canvas} frame={frame}>
        {children}
      </PreviewShell>
    );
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

function PhonePreview({ frame }: { frame: IframePreviewProps }) {
  return (
    <div className="s-preview-phone">
      <div className="s-preview-phone-screen">
        <IframePreview {...frame} standalone />
      </div>
    </div>
  );
}

function FullscreenPreview({ frame, mode, onClose }: {
  frame: IframePreviewProps;
  mode: PreviewMode;
  onClose: () => void;
}) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  React.useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog ref={dialog} aria-label={`${frame.title} fullscreen preview`} className="s-preview-dialog" onClose={onClose}>
      <div className="s-preview-panel-head">
        <span className="s-preview-panel-title">{frame.title}</span>
        <button type="button" className="s-preview-close" aria-label="Close fullscreen" onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" size={16} strokeWidth={1.8} />
        </button>
      </div>
      <div className="s-preview-dialog-body">
        {mode === "mobile" ? <PhonePreview frame={frame} /> : <IframePreview {...frame} standalone />}
      </div>
    </dialog>
  );
}

// 外骨骼：Preview/Code 标签栏 + 尺寸切换 + 全屏，内容居中于大画布。
function PreviewShell({
  children,
  code,
  filename,
  note,
  canvas,
  frame,
}: {
  children: ReactNode;
  code?: string;
  filename?: string;
  note?: string;
  canvas?: boolean;
  frame?: IframePreviewProps;
}) {
  const panelId = React.useId();
  const reduced = useReducedMotion();
  const transition = reduced ? { duration: 0 } : motionTokens.spring.morph;
  const tabIndicator = frame ? (
    <motion.i className="s-view-indicator" layoutId={`${panelId}-tab`} transition={transition} />
  ) : <i className="s-view-indicator" />;
  const modeIndicator = frame ? (
    <motion.span className="s-shell-highlight" layoutId={`${panelId}-mode`} transition={transition} />
  ) : <span className="s-shell-highlight" />;
  const [tab, setTab] = React.useState<PreviewTab>("preview");
  const [mode, setMode] = React.useState<PreviewMode>("fit");
  const [fullscreen, setFullscreen] = React.useState(false);

  React.useEffect(() => {
    if (!fullscreen || frame) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen, frame]);

  return (
    <section className="s-preview-section" data-standalone={frame ? true : undefined} aria-label="Preview">
      <div className="s-view-bar">
        <div
          className="s-view-tabs"
          role="tablist"
          aria-label="Component preview"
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
              {!frame && <Eye aria-hidden="true" size={14} strokeWidth={1.8} />}
              Preview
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
              {!frame && <CodeXml aria-hidden="true" size={14} strokeWidth={1.8} />}
              Code
            </span>
            {tab === "code" ? tabIndicator : null}
          </button>
        </div>

        {(!frame || tab === "preview") && (
          <div className="s-view-tools">
            {!frame && <span className="s-view-hint">Live · keyboard ready</span>}
            <div className="s-shell-tools">
              <div
                className="s-shell-switch"
                role="radiogroup"
                aria-label="Preview size"
                onKeyDown={selectByKey}
              >
                {/* biome-ignore lint/a11y/useSemanticElements: 预览尺寸切换保持 ARIA radio 语义，与控件一致 */}
                <button
                  type="button"
                  role="radio"
                  tabIndex={mode === "fit" ? 0 : -1}
                  aria-checked={mode === "fit"}
                  aria-label="Fit"
                  title="Fit"
                  className="s-shell-option"
                  onClick={() => setMode("fit")}
                >
                  {mode === "fit" ? modeIndicator : null}
                  <Scan aria-hidden="true" size={14} strokeWidth={1.8} />
                </button>
                {/* biome-ignore lint/a11y/useSemanticElements: 预览尺寸切换保持 ARIA radio 语义，与控件一致 */}
                <button
                  type="button"
                  role="radio"
                  tabIndex={mode === "mobile" ? 0 : -1}
                  aria-checked={mode === "mobile"}
                  aria-label="Mobile"
                  title="Mobile"
                  className="s-shell-option"
                  onClick={() => setMode("mobile")}
                >
                  {mode === "mobile" ? modeIndicator : null}
                  <Smartphone aria-hidden="true" size={14} strokeWidth={1.8} />
                </button>
              </div>
              <button
                type="button"
                className="s-shell-expand"
                aria-label="Fullscreen preview"
                title="Fullscreen"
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
        {frame ? (
          <div hidden={tab !== "preview"}>
            <div className="s-preview-canvas">
              {mode === "mobile" ? <PhonePreview frame={frame} /> : <div className="s-preview-fit">{children}</div>}
            </div>
          </div>
        ) : tab === "preview" && (
          <div className={`s-preview-stage${fullscreen ? " is-fullscreen" : ""}`}>
            {fullscreen ? (
              <div
                className="s-preview-backdrop"
                aria-hidden="true"
                onClick={() => setFullscreen(false)}
              />
            ) : null}
            <div className="s-preview-panel">
              {fullscreen ? (
                <div className="s-preview-panel-head">
                  <span className="s-preview-panel-title">Preview</span>
                  <button
                    type="button"
                    className="s-preview-close"
                    aria-label="Close fullscreen"
                    onClick={() => setFullscreen(false)}
                  >
                    <X aria-hidden="true" size={16} strokeWidth={1.8} />
                  </button>
                </div>
              ) : null}
              <div className="s-preview-canvas">
                <div className="s-preview-shell" data-mode={mode}>
                  <div className="s-preview-bezel" aria-hidden="true" />
                  {mode === "mobile" ? (
                    <div className="s-preview-phone">
                      <div className="s-preview-phone-screen">
                        <div className={canvas ? "s-preview-screen s-chart-canvas" : "s-preview-screen"}>
                          {children}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className={canvas ? "s-preview-fit s-chart-canvas" : "s-preview-fit"}>
                      {children}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {frame && fullscreen && (
        <FullscreenPreview frame={frame} mode={mode} onClose={() => setFullscreen(false)} />
      )}
    </section>
  );
}
