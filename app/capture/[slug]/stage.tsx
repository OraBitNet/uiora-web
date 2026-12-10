"use client";

import { useEffect, useState } from "react";
import { getExamples } from "@/components/site/examples";

function ResetBoundary({ children }: { children: React.ReactNode }) {
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const reset = () => setNonce((value) => value + 1);
    window.addEventListener("__showcase-reset", reset);
    return () => window.removeEventListener("__showcase-reset", reset);
  }, []);

  return <div key={nonce}>{children}</div>;
}

export function CaptureStage({ slug, wide }: { slug: string; wide: boolean }) {
  const example = getExamples(slug)?.[0];

  return (
    <>
      <style>{`
        header.s-header, footer.s-footer { display: none !important; }
        html, body { margin: 0; background: var(--surface-muted); }
        #showcase-stage {
          min-height: 100vh;
          display: grid;
          place-items: center;
          box-sizing: border-box;
          padding: ${wide ? "40px" : "32px"};
        }
        #showcase-frame {
          width: ${wide ? "1400px" : "780px"};
          min-height: ${wide ? "520px" : "360px"};
          box-sizing: border-box;
          padding: ${wide ? "32px" : "28px"};
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        /* 百分比宽度在 grid 的居中对齐下会塌成 0；这层撑满后按确定宽度解析。 */
        #showcase-frame > * {
          display: flex;
          width: 100%;
          min-width: 0;
          align-items: center;
          justify-content: center;
        }
        #__showcase-cursor {
          position: fixed;
          left: 0;
          top: 0;
          width: 20px;
          height: 20px;
          z-index: 2147483647;
          pointer-events: none;
          opacity: 0;
          transition: transform 0.12s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s ease;
          will-change: transform;
        }
        #__showcase-cursor[data-pressed="true"] { scale: 0.92; }
        #__showcase-finger {
          position: fixed;
          left: 0;
          top: 0;
          width: 30px;
          height: 30px;
          z-index: 2147483647;
          pointer-events: none;
          opacity: 0;
          border-radius: 50%;
          box-sizing: border-box;
          background: color-mix(in oklab, currentColor 7%, transparent);
          border: 1.5px solid color-mix(in oklab, currentColor 58%, transparent);
          box-shadow: 0 2px 10px color-mix(in oklab, var(--foreground) 12%, transparent);
          transition: transform 0.16s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s ease;
          will-change: transform;
        }
      `}</style>
      <div id="showcase-stage">
        <div id="showcase-frame">
          {example ? <ResetBoundary>{example.node}</ResetBoundary> : <p>missing: {slug}</p>}
        </div>
      </div>
    </>
  );
}