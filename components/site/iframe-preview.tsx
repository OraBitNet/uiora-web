"use client";

import { useEffect, useState } from "react";
import type { PreviewDefinition } from "@/lib/preview";

export function IframePreview({ definition }: { definition: PreviewDefinition }) {
  const { slug, demo, title } = definition;
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [attempt, setAttempt] = useState(0);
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
    const status = new MutationObserver(checkState);

    function checkState() {
      const host = frame?.contentDocument?.querySelector<HTMLElement>("[data-preview]");
      if (!host) return;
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
    };
  }, [frame]);

  return (
    <div
      className="s-frame-host"
      data-frame-state={state}
      data-preview-strategy={definition.strategy}
      aria-busy={state === "loading"}
    >
      <iframe key={attempt} ref={setFrame} className="s-preview-iframe" title={title} src={src}
        loading="eager"
        sandbox="allow-scripts allow-same-origin allow-forms" />
      {state === "loading" && <div className="s-preview-status" role="status">正在加载预览…</div>}
      {(state === "error" || state === "unavailable") && (
        <div className="s-preview-status" role="alert">
          预览页面加载失败
          <button type="button" onClick={() => {
            setState("loading");
            setAttempt((value) => value + 1);
          }}>重试</button>
        </div>
      )}
    </div>
  );
}
