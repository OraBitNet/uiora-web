"use client";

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

export const editorsExamples: Record<string, Example[]> = {
  "rich-text-editor": [
    {
      title: "编辑与输出",
      code: richTextDemoCode,
      demo: "EditorOutput",
    },
  ],

  "signature-pad": [
    {
      title: "合同签署",
      code: signatureContractCode,
      demo: "ContractSignature",
    },
  ],

  "file-dropzone": [
    {
      title: "附件上传",
      code: dropAttachmentCode,
      demo: "AttachmentUpload",
    },
  ],

  "avatar-upload": [
    {
      title: "个人资料",
      code: avatarProfileCode,
      demo: "ProfilePhoto",
    },
  ],
};
