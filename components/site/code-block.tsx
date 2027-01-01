"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "use-intl";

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

export function InstallCommand({
  command,
  language = "bash",
}: {
  command: string;
  /** 终端命令的语言标签，默认 bash。 */
  language?: string;
}) {
  const t = useTranslations("copy");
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
        aria-label={copied ? t("copied") : t("copy")}
        onClick={copy}
      >
        {copied ? (
          <Check aria-hidden="true" size={12} strokeWidth={2} />
        ) : (
          <Copy aria-hidden="true" size={12} strokeWidth={1.75} />
        )}
        <span className="s-code-copy-text">
          {copied ? t("copied") : t("copy")}
        </span>
      </button>
    </div>
  );
}
