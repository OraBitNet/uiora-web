"use client";

import { useEffect, useState } from "react";
import type { RegistryPreview } from "@/content/generated/registry";
import { previewUrl, type PreviewEntry } from "@/lib/preview";
import { getPreviewEntry } from "./remote-preview";

export interface IframePreviewProps {
  /** registry 条目名，用来定位预览包。 */
  entry: string;
  /** 演示名；区块与整屏约定导出 Default。 */
  demo?: string;
  /** 生成期固化的预览元数据；传入后首屏直接渲染 iframe，不再等待索引请求。 */
  preview?: RegistryPreview;
  /** iframe 的可访问名称。 */
  title: string;
  standalone?: boolean;
}

function buildDocument(entry: PreviewEntry, demo: string | undefined, standalone: boolean) {
  const styles = ["foundation.css", ...entry.css]
    .map(
      (file) =>
        `<link rel="stylesheet" href="${previewUrl(file, entry.revision)}">`,
    )
    .join("");
  const mount = demo
    ? `const mount = mod.mountDemo; if (!mount) throw new Error("Missing mountDemo"); root.replaceChildren(); mount(root, ${JSON.stringify(demo)}, {});`
    : `const mount = mod.mountNamed; if (!mount) throw new Error("Missing mountNamed"); root.replaceChildren(); mount(root, ${JSON.stringify(entry.exportName)}, {});`;

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>
  try {
    var source = parent.document.documentElement;
    if (source.dataset.theme) document.documentElement.dataset.theme = source.dataset.theme;
    if (source.dataset.accent) document.documentElement.dataset.accent = source.dataset.accent;
    if (${standalone}) {
      window.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !event.defaultPrevented && !event.isComposing) {
          window.frameElement?.closest("dialog[open]")?.close();
        }
      });
      for (const face of parent.document.fonts) document.fonts.add(face);
      for (const token of ["--font-inter", "--font-geist"]) {
        const family = parent.getComputedStyle(source).getPropertyValue(token);
        if (family) document.documentElement.style.setProperty(token, family);
      }
    }
  } catch (error) {}
</script>
${styles}
<link rel="modulepreload" href="${previewUrl(entry.entry, entry.revision)}">
<style>
  html, body { margin: 0; min-height: 100%; background: var(--background); color: var(--foreground); }
  body { font-family: var(--font-body); }
  #root { min-height: 100vh; }
  ${standalone ? `
    h1, h2, h3, h4, p, figure, pre { margin: 0; }
    button { font: inherit; letter-spacing: inherit; }
    #root { display: grid; grid-template-columns: minmax(0, 1fr); place-items: center; padding: var(--space-8); }
  ` : ""}
  .s-preview-loading { padding: 24px; color: var(--text-secondary); font-size: var(--text-sm); }
</style>
</head>
<body>
<div id="root"><p class="s-preview-loading">正在加载预览…</p></div>
<script type="module">
  const root = document.getElementById("root");
  try {
    const stylesReady = Promise.all(
      [...document.querySelectorAll('link[rel="stylesheet"]')].map((link) =>
        link.sheet
          ? Promise.resolve()
          : new Promise((resolve) => {
              link.addEventListener("load", resolve, { once: true });
              link.addEventListener("error", resolve, { once: true });
            }),
      ),
    );
    const mod = await import(${JSON.stringify(previewUrl(entry.entry, entry.revision))});
    await stylesReady;
    ${mount}
  } catch (error) {
    console.error("[uiora iframe preview]", error);
    root.textContent = "预览加载失败";
  }
</script>
</body>
</html>`;
}

export function IframePreview({ entry, demo, preview, title, standalone = false }: IframePreviewProps) {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [resolved, setResolved] = useState<PreviewEntry | null>(preview ?? null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const screen = frame?.parentElement;
    if (!standalone || !frame || !screen) return;
    const resize = new ResizeObserver(([entry]) => {
      frame.style.transform = `scale(${entry.contentRect.width / frame.offsetWidth})`;
    });
    resize.observe(screen);
    return () => resize.disconnect();
  }, [frame, standalone]);

  useEffect(() => {
    if (preview) {
      setResolved(preview);
      setError(null);
      return;
    }
    let alive = true;
    setResolved(null);
    setError(null);
    getPreviewEntry(entry)
      .then((next) => {
        if (!alive) return;
        setResolved(next);
      })
      .catch((cause: unknown) => {
        if (!alive) return;
        setError(cause instanceof Error ? cause.message : "预览加载失败");
      });
    return () => {
      alive = false;
    };
  }, [entry, preview]);

  useEffect(() => {
    if (!frame) return;
    const sync = () => {
      const doc = frame.contentDocument;
      if (!doc) return;
      const root = document.documentElement;
      if (root.dataset.theme) doc.documentElement.dataset.theme = root.dataset.theme;
      else delete doc.documentElement.dataset.theme;
      if (root.dataset.accent) doc.documentElement.dataset.accent = root.dataset.accent;
      else delete doc.documentElement.dataset.accent;
    };
    frame.addEventListener("load", sync);
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-accent"],
    });
    sync();
    return () => {
      frame.removeEventListener("load", sync);
      observer.disconnect();
    };
  }, [frame]);

  if (error) {
    return <p className="s-small">预览不可用：{error}</p>;
  }

  if (!resolved) {
    return <p className="s-small">正在加载预览…</p>;
  }

  return (
    <iframe
      ref={setFrame}
      className="s-preview-iframe"
      title={title}
      srcDoc={buildDocument(resolved, demo, standalone)}
      sandbox="allow-scripts allow-same-origin allow-forms"
    />
  );
}
