/**
 * Pro 下载中心数据
 * ---------------------------------------------------------------------------
 * 只读取 item / item_version / item_file 的元数据与文件数量，不把文件内容
 * 带进页面。真正的源码仍然通过 /r/pro/<name> 的 Bearer + entitlement 通道发放。
 */
import type { InferSelectModel } from "drizzle-orm";
import { count, desc, eq, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { item, itemFile, itemVersion } from "@/lib/db/schema";
import type { ProContract, ProStatus } from "@/lib/pro/contract";

type ItemRow = InferSelectModel<typeof item>;
type VersionRow = InferSelectModel<typeof itemVersion>;

export interface ProDownloadItem {
  name: string;
  kind: string;
  status: ProStatus;
  contract: ProContract | null;
  title: string;
  description: string;
  version: string | null;
  publishedAt: string | null;
  fileCount: number;
}

export async function proDownloads(): Promise<ProDownloadItem[]> {
  const db = getDb();
  const items = await db
    .select()
    .from(item)
    .where(eq(item.tier, "pro"))
    .orderBy(item.title);

  if (items.length === 0) return [];

  const versions = await db
    .select()
    .from(itemVersion)
    .where(inArray(itemVersion.itemId, items.map((row) => row.id)))
    .orderBy(desc(itemVersion.publishedAt));

  const latestByItem = new Map<string, VersionRow>();
  for (const version of versions) {
    if (!latestByItem.has(version.itemId)) latestByItem.set(version.itemId, version);
  }

  const latestVersionIds = [...latestByItem.values()].map((version) => version.id);
  const fileCounts =
    latestVersionIds.length > 0
      ? await db
          .select({
            itemVersionId: itemFile.itemVersionId,
            value: count(),
          })
          .from(itemFile)
          .where(inArray(itemFile.itemVersionId, latestVersionIds))
          .groupBy(itemFile.itemVersionId)
      : [];
  const fileCountByVersion = new Map(
    fileCounts.map((row) => [row.itemVersionId, Number(row.value)]),
  );

  return items.map((row: ItemRow) => {
    const version = latestByItem.get(row.id);
    return {
      name: row.name,
      kind: row.kind,
      status: row.status,
      contract: row.contract ?? null,
      title: row.title,
      description: row.descriptionZh ?? row.description,
      version: version?.version ?? null,
      publishedAt: version?.publishedAt.toISOString() ?? null,
      fileCount: version ? (fileCountByVersion.get(version.id) ?? 0) : 0,
    };
  });
}
