/**
 * 文本向量
 * ---------------------------------------------------------------------------
 * 默认使用本地哈希向量，保证没有外部 API 的安装、CI 与自托管环境也能工作；
 * 配置 EMBEDDING_PROVIDER=openai 后改用 OpenAI 兼容的 /embeddings 接口。
 * 数据库列固定为 1536 维，远程模型返回其他维度会直接报错，避免静默写坏索引。
 */
import { createHash } from "node:crypto";

export const EMBEDDING_DIMENSIONS = 1536;
const LOCAL_MODEL = "local-hash-v1";

function remoteEnabled(): boolean {
  return (
    process.env.EMBEDDING_PROVIDER?.trim().toLowerCase() === "openai" &&
    Boolean(process.env.EMBEDDING_API_KEY?.trim())
  );
}

export function embeddingModel(): string {
  return remoteEnabled()
    ? process.env.EMBEDDING_MODEL?.trim() || "text-embedding-3-small"
    : LOCAL_MODEL;
}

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

const REMOTE_BATCH_SIZE = 64;

async function remoteEmbeddings(texts: string[]): Promise<number[][]> {
  const base = (process.env.EMBEDDING_BASE_URL?.trim() || "https://api.openai.com/v1").replace(
    /\/$/,
    "",
  );
  const embeddings: number[][] = [];

  for (let offset = 0; offset < texts.length; offset += REMOTE_BATCH_SIZE) {
    const batch = texts.slice(offset, offset + REMOTE_BATCH_SIZE);
    const response = await fetch(`${base}/embeddings`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${process.env.EMBEDDING_API_KEY?.trim()}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ model: embeddingModel(), input: batch }),
      signal: AbortSignal.timeout(20_000),
    });
    const payload = (await response.json().catch(() => null)) as {
      data?: Array<{ embedding?: unknown }>;
      error?: { message?: string };
    } | null;
    const data = payload?.data;
    if (!response.ok || !Array.isArray(data) || data.length !== batch.length) {
      throw new Error(payload?.error?.message ?? `Embedding 接口返回 HTTP ${response.status}`);
    }
    for (const entry of data) {
      const embedding = entry.embedding;
      if (!Array.isArray(embedding)) {
        throw new Error("Embedding 接口返回了空向量。");
      }
      if (embedding.length !== EMBEDDING_DIMENSIONS) {
        throw new Error(
          `Embedding 维度必须是 ${EMBEDDING_DIMENSIONS}，实际为 ${embedding.length}。`,
        );
      }
      embeddings.push(embedding.map((value) => Number(value)));
    }
  }

  return embeddings;
}

/** 单条与批量共用一条路径；批量只为减少远程调用次数，本地模式仍是同步哈希。 */
export async function embedTexts(texts: string[]): Promise<number[][]> {
  if (texts.length === 0) return [];
  return remoteEnabled() ? remoteEmbeddings(texts) : texts.map((text) => localEmbedding(text));
}

export async function embedText(text: string): Promise<number[]> {
  const [embedding] = await embedTexts([text]);
  if (!embedding) throw new Error("Embedding 接口没有返回向量。");
  return embedding;
}

/** 条目索引用文本：名称、中英文描述、whenToUse 与分类都参与召回。 */
export function itemEmbeddingText(item: {
  name: string;
  title: string;
  description: string;
  descriptionZh?: string | null;
  whenToUse?: string | null;
  whenToUseZh?: string | null;
  category: string;
}): string {
  return [
    item.name,
    item.title,
    item.description,
    item.descriptionZh ?? "",
    item.whenToUse ?? "",
    item.whenToUseZh ?? "",
    item.category,
  ]
    .filter(Boolean)
    .join("\n");
}
