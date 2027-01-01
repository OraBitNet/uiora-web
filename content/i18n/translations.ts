import { createHash } from "node:crypto";
import type { Locale } from "../../lib/i18n/config.ts";

export interface ContentBlock {
  id: string;
  kind: "paragraph" | "heading" | "list" | "code" | "callout" | "example";
  text?: string;
  items?: string[];
  language?: string;
}

export interface ContentTranslation {
  unitId: string;
  locale: Locale;
  sourceLocale: Locale;
  sourceDigest: string;
  status: "current" | "review" | "withdrawn";
  blocks: ContentBlock[];
}

export interface ResolvedContent {
  blocks: ContentBlock[];
  contentLocale: Locale;
  fallback: boolean;
  reason?: "missing" | "stale" | "withdrawn";
}

function normalizedBlock(block: ContentBlock) {
  return {
    id: block.id,
    kind: block.kind,
    text: block.text?.trim() ?? "",
    items: block.items?.map((item) => item.trim()) ?? [],
    language: block.language ?? "",
  };
}

/**
 * 指纹只覆盖稳定的内容 ID 和正文语义字段。路径、共享命令、排版与生成物变化不会
 * 使译文失效；同一语义单元内的文字变化会要求重新确认或回退原文。
 */
export function sourceDigest(blocks: readonly ContentBlock[]): string {
  const canonical = JSON.stringify(
    [...blocks]
      .sort((left, right) => left.id.localeCompare(right.id))
      .map(normalizedBlock),
  );
  return createHash("sha256").update(canonical).digest("hex");
}

export function resolveContent({
  unitId,
  source,
  sourceLocale,
  translation,
  requestedLocale,
}: {
  unitId: string;
  source: readonly ContentBlock[];
  sourceLocale: Locale;
  translation?: ContentTranslation;
  requestedLocale: Locale;
}): ResolvedContent {
  const fallback = (reason: ResolvedContent["reason"]): ResolvedContent => ({
    blocks: [...source],
    contentLocale: sourceLocale,
    fallback: true,
    reason,
  });

  if (!translation) return fallback("missing");
  if (translation.unitId !== unitId) return fallback("missing");
  if (translation.status === "withdrawn") return fallback("withdrawn");
  if (translation.locale !== requestedLocale) return fallback("missing");
  if (translation.sourceDigest !== sourceDigest(source)) {
    return fallback("stale");
  }
  return {
    blocks: [...translation.blocks],
    contentLocale: translation.locale,
    fallback: false,
  };
}
