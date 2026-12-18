import type { BlockCodeExample } from "./types.ts";

export const fileUploadExample: BlockCodeExample = {
  filename: "app/briefs/new/page.tsx",
  summary: "接入投稿附件上传：拖放、类型与大小校验、逐文件进度、失败重试都交给区块处理。",
  note: "示例把文件发到 /api/uploads。接入时替换该地址与鉴权方式，并在服务端再次校验类型与大小；FileUpload 只负责客户端的即时反馈。",
  usage: `<FileUpload
  {...fileUploadSample}
  value={files}
  onChange={setFiles}
  onUpload={upload}
/>`,
  code: `"use client";

import * as React from "react";
import { ArrowLeft, Send } from "lucide-react";
import { FileUpload } from "@/components/uiora/blocks/file-upload/file-upload";
import type { FileUploadItem } from "@/components/uiora/blocks/file-upload/file-upload";
import { fileUploadSample } from "@/components/uiora/blocks/file-upload/file-upload.data";

type UploadOptions = {
  onProgress: (percent: number) => void;
  signal: AbortSignal;
};

export default function BriefUploadPage() {
  const [files, setFiles] = React.useState<FileUploadItem[]>([]);
  const [submitted, setSubmitted] = React.useState(false);

  async function upload(file: File, { onProgress, signal }: UploadOptions) {
    const body = new FormData();
    body.append("file", file);
    onProgress(8);
    const response = await fetch("/api/uploads", {
      method: "POST",
      body,
      signal,
    });
    if (!response.ok) throw new Error("Upload failed");
    onProgress(100);
  }

  const blocked = files.length === 0 || files.some((item) => item.error);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-3">
        <a
          href="/briefs"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900"
        >
          <ArrowLeft aria-hidden="true" size={15} />
          Back to briefs
        </a>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">New brief</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Attach the brief deck and any supporting notes.
          </p>
        </div>
      </header>

      <FileUpload
        {...fileUploadSample}
        value={files}
        onChange={setFiles}
        onUpload={upload}
      />

      <div className="flex items-center justify-between gap-4 border-t border-neutral-200 pt-5">
        <p className="text-xs text-neutral-500">
          Files are uploaded one at a time; removing a file cancels its upload.
        </p>
        <button
          type="button"
          disabled={blocked}
          onClick={() => setSubmitted(true)}
          className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
        >
          <Send aria-hidden="true" size={15} />
          Submit brief
        </button>
      </div>

      {submitted ? (
        <p role="status" className="text-sm text-neutral-600">
          Brief queued for review.
        </p>
      ) : null}
    </main>
  );
}`,
};
