"use client";

import { useEffect, useState } from "react";
import { getPreviewEntry, type PreviewEntry } from "./remote-preview";

interface IframePreviewProps {
  /** registry 条目名，用来定位预览包。 */
  entry: string;
  /** 演示名；区块与整屏约定导出 Default。 */
  demo?: string;
  /** iframe 的可访问名称。 */
  title: string;
}

function attr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function buildDocument(entry: PreviewEntry, demo: string | undefined, theme: string, accent: string) {
  const version = entry.revision ? `?v=${encodeURIComponent(entry.revision)}` : "";
  const styles = ["foundation.css", ...entry.css]
    .map((file) => `<link rel="stylesheet" href="/preview/${file}${version}">`)
    .join("");
  const mount = demo
    ? `const mount = mod.mountDemo; if (!mount) throw new Error("Missing mountDemo"); root.replaceChildren(); mount(root, ${JSON.stringify(demo)}, {});`
    : `const mount = mod.mountNamed; if (!mount) throw new Error("Missing mountNamed"); root.replaceChildren(); mount(root, ${JSON.stringify(entry.exportName)}, {});`;

  return `<!doctype html>
<html lang="zh-CN" data-theme="${attr(theme)}" data-accent="${attr(accent)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${styles}
<style>
  html, body { margin: 0; min-height: 100%; background: var(--background); color: var(--foreground); }
  body { font-family: var(--font-body); }
  #root { min-height: 100vh; }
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
    const mod = await import(${JSON.stringify(`/preview/${entry.entry}${version}`)});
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

export function IframePreview({ entry, demo, title }: IframePreviewProps) {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [srcDoc, setSrcDoc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setSrcDoc(null);
    setError(null);
    getPreviewEntry(entry)
      .then((preview) => {
        if (!alive) return;
        const root = document.documentElement;
        setSrcDoc(
          buildDocument(
            preview,
            demo,
            root.dataset.theme ?? "light",
            root.dataset.accent ?? "",
          ),
        );
      })
      .catch((cause: unknown) => {
        if (!alive) return;
        setError(cause instanceof Error ? cause.message : "预览加载失败");
      });
    return () => {
      alive = false;
    };
  }, [entry, demo]);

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

  if (!srcDoc) {
    return <p className="s-small">正在加载预览…</p>;
  }

  return (
    <iframe
      ref={setFrame}
      className="s-preview-iframe"
      title={title}
      srcDoc={srcDoc}
      sandbox="allow-scripts allow-same-origin allow-forms"
    />
  );
}
