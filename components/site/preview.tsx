"use client";

import * as React from "react";
import { CodeXml, Eye, Lock, Maximize2, Scan, Smartphone, X } from "lucide-react";
import type { ReactNode } from "react";

import { CodeBlock } from "@/components/uiora/code-block/code-block";
import { ProUnlock } from "./pro-unlock";

type PreviewMode = "fit" | "mobile";
type PreviewTab = "preview" | "code";

export function Preview({
  children,
  code,
  filename,
  block = false,
  canvas = false,
  shell = false,
  locked = false,
}: {
  children: ReactNode;
  code?: string;
  filename?: string;
  block?: boolean;
  canvas?: boolean;
  shell?: boolean;
  /** Pro 条目展示预览，但 Code 标签只显示解锁引导。 */
  locked?: boolean;
}) {
  if (shell) {
    return (
      <PreviewShell code={code} filename={filename} canvas={canvas} locked={locked}>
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

// 外骨骼：Preview/Code 标签栏 + 尺寸切换 + 全屏，内容居中于大画布。
function PreviewShell({
  children,
  code,
  filename,
  canvas,
  locked,
}: {
  children: ReactNode;
  code?: string;
  filename?: string;
  canvas?: boolean;
  locked?: boolean;
}) {
  const [tab, setTab] = React.useState<PreviewTab>("preview");
  const [mode, setMode] = React.useState<PreviewMode>("fit");
  const [fullscreen, setFullscreen] = React.useState(false);

  React.useEffect(() => {
    if (!fullscreen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  return (
    <section className="s-preview-section" aria-label="Preview">
      <div className="s-view-bar">
        <div
          className="s-view-tabs"
          role="tablist"
          aria-label="Component preview"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "preview"}
            onClick={() => setTab("preview")}
          >
            <span>
              <Eye aria-hidden="true" size={14} strokeWidth={1.8} />
              Preview
            </span>
            {tab === "preview" ? <i className="s-view-indicator" /> : null}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "code"}
            onClick={() => setTab("code")}
          >
            <span>
              {locked ? (
                <Lock aria-hidden="true" size={14} strokeWidth={1.8} />
              ) : (
                <CodeXml aria-hidden="true" size={14} strokeWidth={1.8} />
              )}
              Code
            </span>
            {tab === "code" ? <i className="s-view-indicator" /> : null}
          </button>
        </div>

        <div className="s-view-tools">
          <span className="s-view-hint">Live · keyboard ready</span>
          <div className="s-shell-tools">
            <div
              className="s-shell-switch"
              role="radiogroup"
              aria-label="Preview size"
            >
              {/* biome-ignore lint/a11y/useSemanticElements: 预览尺寸切换保持 ARIA radio 语义，与 Arc 控件一致 */}
              <button
                type="button"
                role="radio"
                aria-checked={mode === "fit"}
                aria-label="Fit"
                title="Fit"
                className="s-shell-option"
                onClick={() => setMode("fit")}
              >
                {mode === "fit" ? <span className="s-shell-highlight" /> : null}
                <Scan aria-hidden="true" size={14} strokeWidth={1.8} />
              </button>
              {/* biome-ignore lint/a11y/useSemanticElements: 预览尺寸切换保持 ARIA radio 语义，与 Arc 控件一致 */}
              <button
                type="button"
                role="radio"
                aria-checked={mode === "mobile"}
                aria-label="Mobile"
                title="Mobile"
                className="s-shell-option"
                onClick={() => setMode("mobile")}
              >
                {mode === "mobile" ? (
                  <span className="s-shell-highlight" />
                ) : null}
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
      </div>

      {tab === "code" ? (
        <div className="s-preview-code">
          {locked ? (
            <ProUnlock />
          ) : (
            <CodeBlock code={code ?? ""} language="tsx" filename={filename ?? "usage.tsx"} />
          )}
        </div>
      ) : (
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
    </section>
  );
}
