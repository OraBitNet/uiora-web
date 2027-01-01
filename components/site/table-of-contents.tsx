"use client";

import { useEffect, useRef, useState } from "react";
import { FileText } from "lucide-react";
import { useTranslations } from "use-intl";
import type { TocItem } from "./docs-shell";

/**
 * 本页目录：随滚动高亮当前章节。
 * 用「最后一个越过吸顶栏下沿的标题」判定当前章节，比 IntersectionObserver 在长短不一的章节间更稳定。
 */
export function TableOfContents({
  items,
  markdownHref,
}: {
  items: TocItem[];
  markdownHref?: string;
}) {
  const t = useTranslations("toc");
  const [active, setActive] = useState(items[0]?.id ?? "");
  const tocRef = useRef<HTMLElement>(null);
  const signature = items.map((item) => item.id).join("|");

  useEffect(() => {
    const ids = signature ? signature.split("|") : [];
    const headings = ids
      .map((id) => document.getElementById(`${id}-title`))
      .filter((element): element is HTMLElement => Boolean(element));
    if (headings.length === 0) return;

    let frame = 0;
    const readActiveLine = () => {
      if (!tocRef.current) return 148;
      const styles = window.getComputedStyle(tocRef.current);
      const token = Number.parseFloat(
        styles.getPropertyValue("--site-toc-active-line"),
      );
      if (Number.isFinite(token)) return token;
      // 自定义属性可能以 calc() 形式返回；scroll-padding-top 会被浏览器解析为像素。
      const resolved = Number.parseFloat(styles.scrollPaddingTop);
      return Number.isFinite(resolved) ? resolved : 148;
    };
    let line = readActiveLine();
    const update = () => {
      frame = 0;
      let current = headings[0]?.id.replace(/-title$/, "") ?? "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) {
          current = heading.id.replace(/-title$/, "");
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      line = readActiveLine();
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, [signature]);

  return (
    <aside ref={tocRef} className="s-toc" aria-label={t("label")}>
      <p className="s-toc-title">{t("title")}</p>
      <ul className="s-toc-list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-active={active === item.id ? "" : undefined}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      {markdownHref ? (
        <div className="s-toc-footer">
          <a
            className="s-toc-link"
            href={markdownHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText aria-hidden="true" size={13} strokeWidth={1.8} />
            {t("markdown")}
          </a>
        </div>
      ) : null}
    </aside>
  );
}
