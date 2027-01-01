"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";
import type { PreviewDefinition } from "@/lib/preview";

export function IframePreview({
  definition,
  autoHeight = false,
}: {
  definition: PreviewDefinition;
  autoHeight?: boolean;
}) {
  const t = useTranslations("preview");
  const { slug, demo, title } = definition;
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error" | "unavailable">("loading");
  const src = `/frame/${slug}?demo=${encodeURIComponent(demo)}`;

  useEffect(() => {
    if (!frame) return;
    const parent = document.documentElement;
    const controller = new AbortController();
    let settled = false;
    let poll = 0;
    const timeout = window.setTimeout(() => fail(), 30000);
    const observer = new MutationObserver(syncTheme);
    let resizeObserver: ResizeObserver | undefined;
    let autoHeightContent: Element | null = null;
    let lastMeasuredHeight = 0;

    function finish(next: "ready" | "error" | "unavailable") {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      window.clearInterval(poll);
      setState(next);
    }

    function fail() {
      finish("unavailable");
    }

    function syncTheme() {
      const root = frame?.contentDocument?.documentElement;
      if (!root) return;
      for (const key of ["theme", "accent"]) {
        if (parent.dataset[key]) root.dataset[key] = parent.dataset[key];
        else delete root.dataset[key];
      }
    }
    const status = new MutationObserver(() => {
      checkState();
      observeAutoHeight();
    });

    function measureHeight() {
      if (!autoHeight) return;
      const doc = frame?.contentDocument;
      const page = doc?.querySelector<HTMLElement>(".s-frame-page");
      const content = doc?.querySelector<HTMLElement>("[data-preview] > *");
      const styles = doc?.defaultView?.getComputedStyle(page ?? document.body);
      if (!page || !content || !styles) return;
      const verticalPadding =
        Number.parseFloat(styles.paddingTop) + Number.parseFloat(styles.paddingBottom);
      const section = frame?.closest<HTMLElement>(".s-preview-section");
      const canvasHeight = section
        ? Number.parseFloat(getComputedStyle(section).getPropertyValue("--canvas-height"))
        : 0;
      const baseHeight = Number.isFinite(canvasHeight) ? Math.max(0, canvasHeight - 2) : 0;
      const contentHeight = Math.ceil(
        content.getBoundingClientRect().height + verticalPadding,
      ) + 1;
      const nextHeight =
        contentHeight <= baseHeight + 1
          ? baseHeight
          : Math.max(contentHeight, baseHeight);
      if (nextHeight > 0 && Math.abs(nextHeight - lastMeasuredHeight) > 1) {
        lastMeasuredHeight = nextHeight;
        setMeasuredHeight(nextHeight);
      }
    }

    function observeAutoHeight() {
      if (!autoHeight) return;
      const content = frame?.contentDocument?.querySelector<HTMLElement>("[data-preview] > *");
      if (!content) return;
      if (content !== autoHeightContent) {
        resizeObserver?.disconnect();
        autoHeightContent = content;
        resizeObserver = new ResizeObserver(measureHeight);
        resizeObserver.observe(content);
      }
      measureHeight();
    }

    function checkState() {
      const host = frame?.contentDocument?.querySelector<HTMLElement>("[data-preview]");
      if (!host) return;
      observeAutoHeight();
      const next = host?.dataset.state;

      if (next === "ready") finish("ready");
      else if (next === "error") finish("error");
      else if (next === "unavailable") finish("unavailable");
      else if (host.childElementCount > 0 || host.textContent?.trim()) {
        // Cached preview bundles can commit without emitting their ready
        // callback. Mounted content is the durable cross-build signal.
        finish("ready");
      }
    }

    let connected: Document | undefined;
    function connect() {
      const doc = frame?.contentDocument;
      if (!doc || doc.URL === "about:blank" || doc === connected) return;
      connected = doc;
      const host = doc.querySelector<HTMLElement>("[data-preview]");
      if (!host) {
        // The frame can finish loading immediately before Next hydrates the
        // preview host. Poll briefly instead of permanently rejecting it.
        window.setTimeout(() => {
          if (!settled) checkState();
        }, 100);
        window.clearInterval(poll);
        poll = window.setInterval(checkState, 50);
        return;
      }
      syncTheme();
      status.disconnect();
      status.observe(host, {
        attributes: true,
        attributeFilter: ["data-state"],
        childList: true,
        subtree: true,
      });
      checkState();
      observeAutoHeight();
      window.clearInterval(poll);
      poll = window.setInterval(checkState, 50);
      const dialog = frame?.closest("dialog");
      if (dialog) {
        doc.defaultView?.addEventListener("keydown", (event) => {
          if (event.key === "Escape" && !event.defaultPrevented && !event.isComposing) {
            event.preventDefault();
            dialog.close();
          }
        }, { signal: controller.signal });
      }
    }
    observer.observe(parent, { attributes: true, attributeFilter: ["data-theme", "data-accent"] });
    frame.addEventListener("load", connect, { signal: controller.signal });
    if (frame.contentDocument?.readyState === "complete") connect();
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(poll);
      controller.abort();
      observer.disconnect();
      status.disconnect();
      resizeObserver?.disconnect();
    };
  }, [autoHeight, frame]);

  return (
    <div
      className="s-frame-host"
      data-frame-state={state}
      data-preview-strategy={definition.strategy}
      aria-busy={state === "loading"}
      style={autoHeight && measuredHeight ? { height: `${measuredHeight}px` } : undefined}
    >
      <iframe key={attempt} ref={setFrame} className="s-preview-iframe" title={title} src={src}
        loading="eager"
        sandbox="allow-scripts allow-same-origin allow-forms" />
      {state === "loading" && (
        <div className="s-preview-status" role="status">
          {t("loading")}
        </div>
      )}
      {(state === "error" || state === "unavailable") && (
        <div className="s-preview-status" role="alert">
          {t("iframeFailed")}
          <button
            type="button"
            onClick={() => {
              setState("loading");
              setAttempt((value) => value + 1);
            }}
          >
            {t("retry")}
          </button>
        </div>
      )}
    </div>
  );
}
