"use client";

import * as React from "react";
import {
  RichTextEditor,
  type RichTextEditorHandle,
  type RichTextValue,
} from "@/components/uiora/rich-text-editor/rich-text-editor";
import {
  SignaturePad,
  type InkStroke,
} from "@/components/uiora/signature-pad/signature-pad";
import {
  FileDropzone,
  type FileDropzoneItem,
  type FileDropzoneUploadOptions,
} from "@/components/uiora/file-dropzone/file-dropzone";
import { AvatarUpload } from "@/components/uiora/avatar-upload/avatar-upload";

import type { Example } from "./types";

const richTextDemoCode = `<div className="s-editor-demo">
  <RichTextEditor
    ref={editor}
    defaultValue={sample}
    onChange={setValue}
    onHistoryChange={setHistory}
  />
  <pre>{format === "markdown" ? value.markdown : value.html}</pre>
</div>`;

const signatureContractCode = `<SignaturePad
  signer="林知远"
  fileName="lin-signature"
  label="签署姓名"
  onChange={setStrokes}
/>`;
const dropAttachmentCode = `<FileDropzone
  accept=".pdf,image/*"
  maxFiles={3}
  maxSize={10 * 1024 * 1024}
  label="添加附件"
  defaultItems={items}
  onUpload={simulateFileUpload}
/>`;

const avatarProfileCode = `<AvatarUpload
  name="林知远"
  onUpload={async (image, { report }) => {
    await simulateProgress(report);
  }}
/>`;

const simulateProgress = (report: (value: number) => void, duration = 1200) =>
  new Promise<void>((resolve) => {
    const start = performance.now();
    const step = (now: number) => {
      const value = Math.min(1, (now - start) / duration);
      report(value);
      if (value < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });

function simulateFileUpload(
  item: FileDropzoneItem,
  { onProgress, signal }: FileDropzoneUploadOptions,
) {
  return new Promise<void>((resolve, reject) => {
    let percent = 0;
    const timer = setInterval(() => {
      percent = Math.min(100, percent + 12);
      onProgress(percent);
      if (percent < 100) return;
      clearInterval(timer);
      if (item.name.toLowerCase().includes("draft")) {
        reject(new Error("草稿文件未通过校验"));
      } else {
        resolve();
      }
    }, 180);
    signal.addEventListener("abort", () => {
      clearInterval(timer);
      reject(new Error("已取消"));
    });
  });
}

const richTextSample =
  "<h2>冬季发布说明</h2><p>这一版把设置页拆成三个面板，并把快捷键收进 <strong>命令面板</strong>。</p><ul><li>新增批量导出</li><li>深色模式跟随系统</li></ul><blockquote><p>升级后旧链接会自动跳转。</p></blockquote>";

/** The editor emits one flat HTML line; the preview breaks it at block boundaries and indents the nesting. */
function formatHtml(html: string): string {
  const block = "p|h1|h2|h3|ul|ol|li|blockquote|pre|hr";
  const spaced = html
    .replace(new RegExp(`<(${block})(\\s[^>]*)?>`, "gi"), "\n<$1$2>")
    .replace(new RegExp(`</(${block})>`, "gi"), "</$1>\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
  let depth = 0;
  return spaced
    .split("\n")
    .map((line) => {
      const text = line.trim();
      if (!text) return "";
      if (/^<\//.test(text)) depth = Math.max(0, depth - 1);
      const out = `${"  ".repeat(depth)}${text}`;
      const name = /^<([a-z0-9]+)/i.exec(text)?.[1]?.toLowerCase();
      const closesItself = /\/>$/.test(text) || (name ? new RegExp(`</${name}>$`, "i").test(text) : false);
      if (name && !/^<\//.test(text) && !closesItself && !["hr", "br", "img"].includes(name)) depth += 1;
      return out;
    })
    .filter(Boolean)
    .join("\n");
}

function RichTextDemo() {
  const editor = React.useRef<RichTextEditorHandle>(null);
  const [value, setValue] = React.useState<RichTextValue>({
    html: "",
    markdown: "",
    text: "",
    empty: true,
  });
  const [history, setHistory] = React.useState({ canUndo: false, canRedo: false });
  const [format, setFormat] = React.useState<"markdown" | "html">("markdown");
  const [copied, setCopied] = React.useState(false);
  const copyTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const node = editor.current;
    if (node) {
      setValue({
        html: node.getHTML(),
        markdown: node.getMarkdown(),
        text: node.getText(),
        empty: !node.getText(),
      });
    }
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  function copy() {
    const clipboard = navigator.clipboard;
    if (!clipboard) return;
    const text = format === "markdown" ? value.markdown : formatHtml(value.html);
    void clipboard.writeText(text).then(() => {
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1600);
    }, () => undefined);
  }

  function reset() {
    editor.current?.setHTML(richTextSample);
    setFormat("markdown");
  }

  return (
    <div className="s-editor-demo">
      <div className="s-editor-demo-card">
        <div className="s-editor-demo-head">
          <div className="s-editor-demo-actions">
            <button type="button" disabled={!history.canUndo} onClick={() => editor.current?.undo()}>
              撤销
            </button>
            <button type="button" disabled={!history.canRedo} onClick={() => editor.current?.redo()}>
              重做
            </button>
            <button type="button" onClick={reset}>重置示例</button>
          </div>
          <span className="s-editor-demo-count">{value.text.replace(/\s/g, "").length} 字符</span>
        </div>
        <div className="s-editor-demo-body">
          <div className="s-editor-demo-writer">
            <RichTextEditor
              ref={editor}
              defaultValue={richTextSample}
              aria-label="发布说明"
              onChange={setValue}
              onHistoryChange={setHistory}
            />
          </div>
          <div className="s-editor-demo-output">
            <div className="s-editor-demo-outputBar">
              <div className="s-editor-demo-seg">
                <button type="button" aria-pressed={format === "markdown"} onClick={() => setFormat("markdown")}>
                  Markdown
                </button>
                <button type="button" aria-pressed={format === "html"} onClick={() => setFormat("html")}>
                  HTML
                </button>
              </div>
              <button type="button" className="s-editor-demo-copy" onClick={copy}>
                {copied ? "已复制" : "复制"}
              </button>
            </div>
            <pre className="s-editor-demo-source" aria-live="polite">
              {format === "markdown" ? value.markdown : formatHtml(value.html)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

function SignatureContractDemo() {
  const [, setStrokes] = React.useState<InkStroke[]>([]);
  return (
    <div className="s-sign-demo">
      <SignaturePad
        signer="林知远"
        fileName="lin-signature"
        label="签署姓名"
        onChange={setStrokes}
      />
    </div>
  );
}

function DropAttachmentDemo() {
  return (
    <div className="s-drop-demo">
      <FileDropzone
        accept=".pdf,image/*"
        maxFiles={3}
        maxSize={10 * 1024 * 1024}
        label="添加附件"
        description="拖入合同或截图，也可以从设备中选择"
        defaultItems={uploadHistoryItems}
        onUpload={simulateFileUpload}
      />
    </div>
  );
}

const uploadHistoryItems: FileDropzoneItem[] = [
  { id: "q3", name: "q3-report.pdf", size: 842_000, status: "uploaded", progress: 100 },
  {
    id: "brand",
    name: "brand-kit.zip",
    size: 5_400_000,
    status: "failed",
    error: "网络中断，请重试",
    retryable: true,
  },
];

function AvatarProfileDemo() {
  return (
    <div className="s-avatar-demo">
      <div className="s-avatar-demo-head">
        <h3 className="s-avatar-demo-title">个人资料</h3>
        <p className="s-avatar-demo-lede">点击头像选择照片，拖动与滚轮调整裁剪。上传为模拟过程。</p>
      </div>
      <AvatarUpload
        name="林知远"
        onUpload={async (_image, { report }) => {
          await simulateProgress(report);
        }}
        onRemove={() => undefined}
      />
    </div>
  );
}

export const editorsExamples: Record<string, Example[]> = {
  "rich-text-editor": [
    {
      title: "编辑与输出",
      code: richTextDemoCode,
      node: <RichTextDemo />,
    },
  ],

  "signature-pad": [
    {
      title: "合同签署",
      code: signatureContractCode,
      node: <SignatureContractDemo />,
    },
  ],

  "file-dropzone": [
    {
      title: "附件上传",
      code: dropAttachmentCode,
      node: <DropAttachmentDemo />,
    },
  ],

  "avatar-upload": [
    {
      title: "个人资料",
      code: avatarProfileCode,
      node: <AvatarProfileDemo />,
    },
  ],

};
