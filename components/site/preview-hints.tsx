"use client";

import * as ReactDOM from "react-dom";
import type { RegistryPreview } from "@/content/generated/registry";
import { previewUrl } from "@/lib/preview";

/**
 * 在 SSR 阶段就把当前页面的预览资源交给浏览器：组件页的 CSS/JS 走 preinit
 * 提前参与首屏；iframe 页只预热缓存，避免把区块样式应用到父页面。
 */
export function PreviewHints({
  preview,
  frame = false,
}: {
  preview?: RegistryPreview;
  /** iframe 预览的样式只在 iframe 内生效，父页面只预热缓存，不真正应用。 */
  frame?: boolean;
}) {
  if (!preview) return null;

  for (const file of preview.css) {
    const href = previewUrl(file, preview.revision, preview.base);
    if (frame) {
      ReactDOM.preload(href, { as: "style", fetchPriority: "high" });
    } else {
      ReactDOM.preinit(href, { as: "style", fetchPriority: "high" });
    }
  }

  const entry = previewUrl(preview.entry, preview.revision, preview.base);
  if (frame) {
    ReactDOM.preloadModule(entry, { as: "script" });
  } else {
    ReactDOM.preinitModule(entry, { as: "script" });
  }
  return null;
}
