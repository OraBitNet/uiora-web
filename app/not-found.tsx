import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/uiora/button/button";

export const metadata: Metadata = {
  title: "页面不存在",
  description: "当前地址没有对应页面，可以从组件总览或安装指南重新进入。",
};

export default function NotFound() {
  return (
    <div className="s-wrap" id="content">
      <div className="s-page-head">
        <p className="s-small">404</p>
        <h1 className="s-h1">这个地址没有内容</h1>
        <p className="s-lede">
          页面可能已经改名或被移除。可以从组件总览重新查找，或者在安装指南里确认分发地址。
        </p>
        <div className="s-hero-actions">
          <Button asChild>
            <Link href="/components">浏览组件</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs">安装指南</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
