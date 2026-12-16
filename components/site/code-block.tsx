"use client";

import * as React from "react";
import { Check, Copy, FileCode2 } from "lucide-react";

function useCopy(text: string) {
  const [copied, setCopied] = React.useState(false);

  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }, [text]);

  return { copied, copy };
}

export function CodeBlock({
  code,
  language,
  filename,
}: {
  code: string;
  /** 左上角语言标签，例如 tsx、css；不传则不渲染标签。 */
  language?: string;
  /** 传入文件名时切换为 Arc 式代码块：文件头、行号与常驻复制按钮。 */
  filename?: string;
}) {
  const { copied, copy } = useCopy(code);
  const copyAction = (
    <button type="button" className="s-code-copy" onClick={copy}>
      {copied ? (
        <>
          <Check aria-hidden="true" size={12} strokeWidth={2} />
          已复制
        </>
      ) : (
        <>
          <Copy aria-hidden="true" size={12} strokeWidth={1.75} />
          复制
        </>
      )}
    </button>
  );

  return (
    <div className="s-code" data-language={filename ? undefined : language} data-file={filename ? "" : undefined}>
      {filename ? (
        <div className="s-code-head">
          <span className="s-code-file">
            <FileCode2 aria-hidden="true" size={14} strokeWidth={1.8} />
            {filename}
          </span>
          {copyAction}
        </div>
      ) : (
        <>
          {language ? <span className="s-code-lang">{language}</span> : null}
          {copyAction}
        </>
      )}
      <pre><code>{filename ? code.split("\n").map((line, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: 代码行按原始顺序渲染，行号就是稳定的位置标识。
        <span className="s-code-line" key={`${index}-${line}`}>
          <span className="s-code-line-no" aria-hidden="true">{index + 1}</span>
          <span className="s-code-line-text">{line || " "}</span>
        </span>
      )) : code}</code></pre>
    </div>
  );
}

export function InstallCommand({
  command,
  language = "bash",
}: {
  command: string;
  /** 终端命令的语言标签，默认 bash。 */
  language?: string;
}) {
  const { copied, copy } = useCopy(command);

  return (
    <div className="s-install">
      <div className="s-install-scroll">
        <span className="s-install-lang">{language}</span>
        <span aria-hidden="true">$</span>
        <code>{command}</code>
      </div>
      <button
        type="button"
        className="s-code-copy s-install-copy"
        aria-label={copied ? "已复制" : "复制"}
        onClick={copy}
      >
        {copied ? (
          <Check aria-hidden="true" size={12} strokeWidth={2} />
        ) : (
          <Copy aria-hidden="true" size={12} strokeWidth={1.75} />
        )}
        <span className="s-code-copy-text">{copied ? "已复制" : "复制"}</span>
      </button>
    </div>
  );
}
