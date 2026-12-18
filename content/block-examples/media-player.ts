import type { BlockCodeExample } from "./types.ts";

export const mediaPlayerExample: BlockCodeExample = {
  filename: "app/listen/page.tsx",
  summary: "把带封面、队列与传输控制的音频播放器放进试听页，播放状态完全由组件自己维护。",
  note: "示例循环由 media-player.data.ts 中的曲目配置生成。接入时把封面与音频地址替换为真实资源，并在需要统计播放行为时监听组件外层的播放事件。",
  usage: `<MediaPlayer />`,
  code: `"use client";

import { Headphones, ShieldCheck } from "lucide-react";
import { MediaPlayer } from "@/components/uiora/blocks/media-player/media-player";

export default function ListenPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600">
          <Headphones aria-hidden="true" size={14} />
          Studio sessions
        </span>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Listen before you license
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-500">
            Three original loops recorded in one afternoon. Preview the full
            queue, then download the stems from your account.
          </p>
        </div>
      </header>

      <div className="flex justify-center">
        <MediaPlayer />
      </div>

      <footer className="flex items-start gap-3 rounded-2xl bg-neutral-50 p-4 text-sm text-neutral-600">
        <ShieldCheck
          aria-hidden="true"
          size={18}
          className="mt-0.5 shrink-0 text-neutral-400"
        />
        <p>
          Every track is cleared for commercial use. The player keeps its own
          transport state, so this page never needs to coordinate playback.
        </p>
      </footer>
    </main>
  );
}`,
};
