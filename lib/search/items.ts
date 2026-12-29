/**
 * 组件检索
 * ---------------------------------------------------------------------------
 * 组件索引在进程内按 registry 数组缓存：首次搜索时批量生成向量，之后只做
 * 余弦比对。默认本地哈希模型离线可用；配置远程 embedding 后使用同一模型空间。
 *
 * 这里刻意不依赖 Next 或数据库，`scripts/check-search.mjs` 可以直接导入。
 */
import { kindForQuery } from "../../content/library.ts";
import { embedText, embedTexts, embeddingModel, itemEmbeddingText } from "./embedding.ts";
import { rerankWithKeyword, type RankedItem, type SearchableItem } from "./rank.ts";

interface ItemIndex {
  items: readonly SearchableItem[];
  model: string;
  vectors: number[][];
}

let cachedIndex: ItemIndex | null = null;

async function indexFor(items: readonly SearchableItem[]): Promise<number[][]> {
  const model = embeddingModel();
  if (cachedIndex && cachedIndex.items === items && cachedIndex.model === model) {
    return cachedIndex.vectors;
  }

  const vectors = await embedTexts(items.map((item) => itemEmbeddingText(item)));
  cachedIndex = { items, model, vectors };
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
export async function searchItems<T extends SearchableItem>(
  items: readonly T[],
  query: string,
  limit = 8,
): Promise<RankedItem<T>[]> {
  const trimmed = query.trim();
  const kind = kindForQuery(trimmed);
  if (!trimmed || kind) {
    const matches = kind ? items.filter((item) => item.kind === kind) : items;
    return matches
      .slice(0, limit)
      .map((item) => ({ item, score: 0, keywordScore: 0, vectorScore: 0 }));
  }

  const vectors = await indexFor(items);
  const queryVector = await embedText(trimmed);
  const candidates = items
    .map((item, index) => ({
      item,
      similarity: cosineSimilarity(queryVector, vectors[index] ?? []),
    }))
    .sort((left, right) => right.similarity - left.similarity)
    .slice(0, Math.max(limit * 4, 32));

  const ranked = rerankWithKeyword(candidates, trimmed, limit);
  // 本地哈希向量只有词面重合才可靠；全部候选都没有关键词命中时视为未命中。
  if (
    embeddingModel().startsWith("local-hash") &&
    ranked.every((entry) => entry.keywordScore === 0)
  ) {
    return [];
  }
  return ranked;
}
