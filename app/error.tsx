"use client";

import { Button } from "@/components/uiora/button/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="s-wrap" id="content">
      <div className="s-page-head">
        <p className="s-small">出错了</p>
        <h1 className="s-h1">页面暂时无法渲染</h1>
        <p className="s-lede">
          可以重试一次；如果问题持续，请返回组件总览或稍后再访问。
        </p>
        <div className="s-home-actions">
          <Button onClick={() => reset()}>重试</Button>
          <Button asChild variant="secondary">
            <a href="/components">浏览组件</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
