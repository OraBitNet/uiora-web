"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { libraryItems } from "@/content/generated/registry";
import type { RegistryPreview } from "@/content/generated/registry";
import { prefetchPreview } from "./remote-preview";

const PREFETCH_DELAY = 80;

const PREVIEW_BY_PATH = new Map<string, RegistryPreview | undefined>();
for (const item of libraryItems) {
  const base =
    item.kind === "block" ? "/blocks" : item.kind === "screen" ? "/screens" : "/components";
  PREVIEW_BY_PATH.set(`${base}/${item.name}`, item.preview);
}

function previewFor(target: EventTarget | null) {
  if (!(target instanceof Element)) return undefined;
  if (target.closest('[data-preview-prefetch="off"]')) return undefined;
  const anchor = target.closest("a[href]");
  if (!(anchor instanceof HTMLAnchorElement)) return undefined;
  const url = new URL(anchor.getAttribute("href") ?? "", window.location.href);
  if (url.origin !== window.location.origin) return undefined;
  return PREVIEW_BY_PATH.get(url.pathname);
}

/**
 * 全站链接预取：指针扫过或键盘聚焦组件链接时，提前把目标预览的 CSS/JS
 * 拉进内存。放在布局层可以同时覆盖侧栏、搜索结果、相关组件与首页目录。
 */
export function PreviewPrefetch() {
  const isFrame = usePathname().startsWith("/frame/");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pending = useRef<RegistryPreview | undefined>(undefined);

  useEffect(() => {
    if (isFrame) return;
    const clear = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = undefined;
      pending.current = undefined;
    };

    const schedule = (preview: RegistryPreview | undefined) => {
      if (!preview) return;
      pending.current = preview;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        timer.current = undefined;
        const target = pending.current;
        pending.current = undefined;
        prefetchPreview(target);
      }, PREFETCH_DELAY);
    };

    const immediate = (event: Event) => {
      const preview = previewFor(event.target);
      if (!preview) return;
      clear();
      prefetchPreview(preview);
    };

    const onPointerOver = (event: PointerEvent) => {
      const preview = previewFor(event.target);
      if (preview) schedule(preview);
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!previewFor(event.relatedTarget)) clear();
    };

    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("pointerdown", immediate);
    document.addEventListener("focusin", immediate);
    document.addEventListener("click", immediate);
    return () => {
      clear();
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("pointerdown", immediate);
      document.removeEventListener("focusin", immediate);
      document.removeEventListener("click", immediate);
    };
  }, [isFrame]);

  return null;
}
