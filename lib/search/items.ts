import { kindForQuery } from "../../content/library.ts";
import { itemEmbeddingText, localEmbedding } from "./embedding.ts";
import { rerankWithKeyword, type RankedItem, type SearchableItem } from "./rank.ts";

// 同一个条目集合只建一次索引，查询时只计算输入文本的向量。
const indexes = new WeakMap<readonly SearchableItem[], number[][]>();

function indexFor(items: readonly SearchableItem[]) {
  let vectors = indexes.get(items);
  if (!vectors) {
    vectors = items.map((item) => localEmbedding(itemEmbeddingText(item)));
    indexes.set(items, vectors);
  }
  return vectors;
}

/** 两个向量都已 L2 归一化，点积即余弦相似度。 */
function cosineSimilarity(left: number[], right: number[]): number {
  const size = Math.min(left.length, right.length);
  let sum = 0;
  for (let index = 0; index < size; index += 1) {
    sum += (left[index] ?? 0) * (right[index] ?? 0);
  }
  return sum;
}

/** 向量召回 + 关键词重排；查询为空时按 registry 顺序返回，行为与旧搜索一致。 */
export function searchItems<T extends SearchableItem>(
  items: readonly T[],
  query: string,
  limit = 8,
): RankedItem<T>[] {
  const trimmed = query.trim();
  const kind = kindForQuery(trimmed);
  if (!trimmed || kind) {
    const matches = kind ? items.filter((item) => item.kind === kind) : items;
    return matches
      .slice(0, limit)
      .map((item) => ({ item, score: 0, keywordScore: 0, vectorScore: 0 }));
  }

  const vectors = indexFor(items);
  const queryVector = localEmbedding(trimmed);
  const candidates = items
    .map((item, index) => ({
      item,
      similarity: cosineSimilarity(queryVector, vectors[index] ?? []),
    }))
    .sort((left, right) => right.similarity - left.similarity)
    .slice(0, Math.max(limit * 4, 32));

  const ranked = rerankWithKeyword(candidates, trimmed, limit);
  // 本地哈希向量只有词面重合才可靠；全部候选都没有关键词命中时视为未命中。
  return ranked.every((entry) => entry.keywordScore === 0) ? [] : ranked;
}
