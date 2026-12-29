/** 文档检索在本地生成归一化向量，CI 与 MCP 使用相同的维度和分词规则。 */
import { createHash } from "node:crypto";
import { KIND_LABELS } from "../../content/library.ts";
import type { SearchableItem } from "./rank.ts";

const EMBEDDING_DIMENSIONS = 1536;

function tokensForEmbedding(text: string): string[] {
  const normalized = text.normalize("NFKC").toLowerCase();
  const tokens = new Set<string>();
  for (const match of normalized.matchAll(/[a-z0-9]+(?:[-_][a-z0-9]+)*/g)) {
    tokens.add(match[0]);
  }
  for (const match of normalized.matchAll(/[\u3400-\u9fff]+/g)) {
    const run = match[0];
    tokens.add(run);
    for (let index = 0; index < run.length; index += 1) {
      const character = run[index];
      if (character) tokens.add(character);
      if (index + 1 < run.length) tokens.add(run.slice(index, index + 2));
    }
  }
  return [...tokens];
}

/** 本地确定性向量：token 哈希到固定维度，带符号累加后 L2 归一化。 */
export function localEmbedding(text: string): number[] {
  const vector = new Float64Array(EMBEDDING_DIMENSIONS);
  for (const token of tokensForEmbedding(text)) {
    const digest = createHash("sha256").update(token).digest();
    const index = digest.readUInt32BE(0) % EMBEDDING_DIMENSIONS;
    const sign = ((digest[4] ?? 0) & 1) === 0 ? 1 : -1;
    vector[index] += sign;
  }

  let norm = 0;
  for (const value of vector) norm += value * value;
  norm = Math.sqrt(norm);
  if (norm === 0) return Array.from(vector);
  return Array.from(vector, (value) => value / norm);
}

/** 条目索引用文本：名称、中英文描述、whenToUse 与类型都参与召回。 */
export function itemEmbeddingText(item: SearchableItem): string {
  return [
    item.name,
    item.title,
    item.description,
    item.descriptionZh ?? "",
    item.whenToUse ?? "",
    item.whenToUseZh ?? "",
    item.kind,
    KIND_LABELS[item.kind],
  ]
    .filter(Boolean)
    .join("\n");
}
