/**
 * 检索排序核心
 * ---------------------------------------------------------------------------
 * 这个模块不依赖数据库或 Next，可以同时被 MCP 路由与 scripts/check-search.mjs
 * 使用。向量召回负责放宽候选，关键词重排负责把名称、标题与 whenToUse 的精确
 * 命中提到前面。
 */

import type { RegistryKind } from "../../content/generated/registry.ts";
import { KIND_LABELS } from "../../content/library.ts";

export interface SearchableItem {
  name: string;
  title: string;
  description: string;
  descriptionZh?: string | null;
  whenToUse?: string | null;
  whenToUseZh?: string | null;
  kind: RegistryKind;
  status?: string;
  dependencies?: readonly string[];
}

export interface RankedItem<T extends SearchableItem> {
  item: T;
  score: number;
  keywordScore: number;
  vectorScore: number;
}

const CJK_RUN = /[\u3400-\u9fff]+/g;
const WORD_RUN = /[a-z0-9]+(?:[-_][a-z0-9]+)*/g;
const LATIN_TOKEN = /^[a-z0-9][a-z0-9_-]*$/;

// 英文停用词不参与打分：短词在长文本里会以子串形式污染排序。
const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "in",
  "is",
  "it",
  "of",
  "on",
  "or",
  "that",
  "the",
  "this",
  "to",
  "was",
  "were",
  "with",
  "you",
  "your",
]);

/** 中文按字、二元组与整段一起入索引，英文按单词入索引。 */
export function queryTokens(query: string): string[] {
  const normalized = query.normalize("NFKC").toLowerCase().trim();
  const tokens = new Set<string>();
  for (const match of normalized.matchAll(WORD_RUN)) {
    if (!STOPWORDS.has(match[0])) tokens.add(match[0]);
  }
  for (const match of normalized.matchAll(CJK_RUN)) {
    const run = match[0];
    tokens.add(run);
    for (let index = 0; index < run.length; index += 1) {
      const character = run[index];
      if (character) tokens.add(character);
      if (index + 1 < run.length) tokens.add(run.slice(index, index + 2));
    }
  }
  return [...tokens].filter((token) => token.length > 0);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function occurrences(text: string, token: string): number {
  if (!token) return 0;
  // 英文按整词匹配，避免 "on" 命中 "button"、"to" 命中 "tooltip"。
  if (LATIN_TOKEN.test(token)) {
    const pattern = new RegExp(`(?<![a-z0-9])${escapeRegExp(token)}(?![a-z0-9])`, "g");
    return text.match(pattern)?.length ?? 0;
  }
  let count = 0;
  let cursor = 0;
  while (true) {
    const found = text.indexOf(token, cursor);
    if (found === -1) return count;
    count += 1;
    cursor = found + token.length;
  }
}

/** 关键词分数：名称 > 标题 > 描述 > whenToUse > 类型；短中文单字降权。 */
export function keywordScore(item: SearchableItem, query: string): number {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return 0;

  const fields = [
    { text: item.name.toLowerCase(), weight: 8 },
    { text: item.title.toLowerCase(), weight: 6 },
    { text: item.description.toLowerCase(), weight: 2.5 },
    { text: (item.descriptionZh ?? "").toLowerCase(), weight: 2.5 },
    { text: `${item.whenToUse ?? ""} ${item.whenToUseZh ?? ""}`.toLowerCase(), weight: 1.8 },
    { text: `${item.kind} ${KIND_LABELS[item.kind]}`.toLowerCase(), weight: 1.2 },
  ];
  const combined = fields.map((field) => field.text).join(" ");
  const ownName = item.name.toLowerCase();
  const nameSegments = new Set(ownName.split("-"));
  const titleWords = new Set(item.title.toLowerCase().split(/\s+/).filter(Boolean));
  let score = 0;

  for (const token of tokens) {
    const lengthWeight = token.length >= 2 ? 1 : 0.12;
    for (const field of fields) {
      const hits = occurrences(field.text, token);
      if (hits > 0) score += field.weight * hits * lengthWeight;
    }
    // 查询里直接点名组件时给足权重，避免被「button」这类通用词稀释。
    if (ownName === token) score += 24;
    else if (nameSegments.has(token)) score += 8;
    if (titleWords.has(token)) score += 4;
  }

  const phrase = query.normalize("NFKC").toLowerCase().trim();
  if (phrase && combined.includes(phrase)) score += 12;
  if (item.name.toLowerCase() === phrase) score += 30;

  return score;
}

/** 纯关键词排序，供 MCP 搜索与评测脚本使用。 */
export function rankByKeyword<T extends SearchableItem>(
  items: readonly T[],
  query: string,
  limit = 8,
): RankedItem<T>[] {
  return items
    .map((item) => {
      const keyword = keywordScore(item, query);
      return { item, score: keyword, keywordScore: keyword, vectorScore: 0 };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** 给向量召回结果加关键词重排：相似度占大头，关键词命中负责纠正语义漂移。 */
export function rerankWithKeyword<T extends SearchableItem>(
  items: ReadonlyArray<{ item: T; similarity: number }>,
  query: string,
  limit = 8,
): RankedItem<T>[] {
  return items
    .map(({ item, similarity }) => {
      const keyword = keywordScore(item, query);
      return {
        item,
        score: similarity * 100 + keyword,
        keywordScore: keyword,
        vectorScore: similarity,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
