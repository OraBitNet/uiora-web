/**
 * Pro 组件向量索引
 * ---------------------------------------------------------------------------
 * Pro 条目发布时由 `/api/deploy/pro` 调用 `indexProItems` 写入 pgvector；
 * `searchProItems` 用余弦距离召回候选，再由关键词分数重排。free 组件的
 * 索引在 `lib/search/free.ts`，两边在 MCP 路由里合并。
 */
import { and, cosineDistance, eq, inArray, sql } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { item, itemEmbedding } from "@/lib/db/schema";
import type { ProStatus } from "@/lib/pro/contract";
import { embedText, embedTexts, embeddingModel, itemEmbeddingText } from "./embedding.ts";
import { rerankWithKeyword, type RankedItem, type SearchableItem } from "./rank.ts";

export interface ProSearchItem extends SearchableItem {
  tier: "pro";
  kind: string;
  status: ProStatus;
}

export interface EmbeddingIndexResult {
  model: string;
  indexed: number;
}

/**
 * 为已入库的 Pro 条目生成并 upsert 向量。
 * 同一 (itemId, model) 覆盖写入，模型切换后旧模型的行保留，搜索只读当前模型。
 */
export async function indexProItems(names?: string[]): Promise<EmbeddingIndexResult> {
  const db = getDb();
  const rows = await db
    .select({
      id: item.id,
      name: item.name,
      title: item.title,
      description: item.description,
      descriptionZh: item.descriptionZh,
      whenToUse: item.whenToUse,
      whenToUseZh: item.whenToUseZh,
      category: item.category,
    })
    .from(item)
    .where(
      names && names.length > 0
        ? and(eq(item.tier, "pro"), inArray(item.name, names))
        : eq(item.tier, "pro"),
    );

  const model = embeddingModel();
  const vectors = await embedTexts(rows.map((row) => itemEmbeddingText(row)));
  let indexed = 0;
  for (const [index, row] of rows.entries()) {
    const vector = vectors[index];
    if (!vector) continue;
    await db
      .insert(itemEmbedding)
      .values({ itemId: row.id, model, embedding: vector })
      .onConflictDoUpdate({
        target: [itemEmbedding.itemId, itemEmbedding.model],
        set: { embedding: vector, updatedAt: new Date() },
      });
    indexed += 1;
  }

  return { model, indexed };
}

/** pgvector 余弦召回 + 关键词重排；调用方负责处理数据库不可用与鉴权。 */
export async function searchProItems(
  query: string,
  limit = 8,
): Promise<RankedItem<ProSearchItem>[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const model = embeddingModel();
  const queryVector = await embedText(trimmed);
  const distance = cosineDistance(itemEmbedding.embedding, queryVector);

  const rows = await getDb()
    .select({
      name: item.name,
      title: item.title,
      description: item.description,
      descriptionZh: item.descriptionZh,
      whenToUse: item.whenToUse,
      whenToUseZh: item.whenToUseZh,
      category: item.category,
      status: item.status,
      kind: item.kind,
      similarity: sql<number>`1 - ${distance}`,
    })
    .from(itemEmbedding)
    .innerJoin(item, eq(itemEmbedding.itemId, item.id))
    .where(and(eq(itemEmbedding.model, model), eq(item.tier, "pro")))
    .orderBy(distance)
    .limit(Math.max(limit * 4, 32));

  return rerankWithKeyword(
    rows.map(({ similarity, ...row }) => ({
      item: { ...row, tier: "pro" as const },
      similarity: Number(similarity),
    })),
    trimmed,
    limit,
  );
}
