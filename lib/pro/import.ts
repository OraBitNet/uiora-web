import { createHash } from "node:crypto";
import { and, eq, notInArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { item, itemFile, itemVersion, publishJob, release } from "@/lib/db/schema";
import {
  isProStatus,
  type ProContract,
  type ProStatus,
  validateProContract,
} from "@/lib/pro/contract";

/**
 * Pro 发布载荷由 `uiora-pro` 的 `npm run bundle:build` 生成。
 * 站点只负责校验与写入，不参与源码拼装。
 */
export interface ProBundleFile {
  path: string;
  target: string;
  content: string;
  sha256: string;
}

export interface ProBundleItem {
  name: string;
  kind: "component" | "special" | "block" | "screen";
  status?: ProStatus;
  contract?: ProContract | null;
  category: string;
  title: string;
  description: string;
  descriptionZh?: string | null;
  whenToUse?: string | null;
  whenToUseZh?: string | null;
  files: ProBundleFile[];
}

export interface ProBundle {
  name: "uiora-pro";
  version: string;
  gitSha?: string | null;
  generatedAt?: string;
  items: ProBundleItem[];
}

const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VERSION = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const KINDS = new Set(["component", "special", "block", "screen"]);

export class BundleError extends Error {}

function assertBundle(bundle: ProBundle) {
  if (bundle?.name !== "uiora-pro") {
    throw new BundleError("载荷必须是 uiora-pro 产物。");
  }
  if (!VERSION.test(bundle.version ?? "")) {
    throw new BundleError(`版本号不合法：${bundle.version}`);
  }
  if (!Array.isArray(bundle.items) || bundle.items.length === 0) {
    throw new BundleError("载荷不含任何条目。");
  }

  for (const entry of bundle.items) {
    if (!NAME.test(entry.name ?? "")) {
      throw new BundleError(`条目名不合法：${entry.name}`);
    }
    if (!KINDS.has(entry.kind)) {
      throw new BundleError(`${entry.name}: kind 不合法（${entry.kind}）`);
    }
    if (entry.status !== undefined && !isProStatus(entry.status)) {
      throw new BundleError(`${entry.name}: status 不合法（${entry.status}）`);
    }
    if (entry.contract !== undefined && entry.contract !== null) {
      const contractProblems = validateProContract(entry.contract);
      if (contractProblems.length > 0) {
        throw new BundleError(
          `${entry.name}: 接入契约无效（${contractProblems.join("；")}）`,
        );
      }
    }
    if ((entry.kind === "block" || entry.kind === "screen") && !entry.contract) {
      throw new BundleError(`${entry.name}: ${entry.kind} 必须提供接入契约`);
    }
    if (!entry.title?.trim() || !entry.description?.trim()) {
      throw new BundleError(`${entry.name}: 缺少 title 或 description`);
    }
    if (!Array.isArray(entry.files) || entry.files.length === 0) {
      throw new BundleError(`${entry.name}: 没有任何文件`);
    }
    for (const file of entry.files) {
      if (!file.target?.startsWith("components/uiora/")) {
        throw new BundleError(`${entry.name}: ${file.target} 必须落在 components/uiora/ 下`);
      }
      const digest = createHash("sha256").update(file.content ?? "").digest("hex");
      if (digest !== file.sha256) {
        throw new BundleError(`${entry.name}: ${file.path} 的 sha256 与内容不一致`);
      }
    }
  }
}

export interface ImportResult {
  version: string;
  items: number;
  files: number;
}

/**
 * 在一个事务里写入条目、版本、文件与发布记录。
 * 同版本重复发布是幂等的：条目元数据覆盖，文件按 path upsert，已删除的文件被清理。
 */
export async function importProBundle(bundle: ProBundle): Promise<ImportResult> {
  assertBundle(bundle);
  const db = getDb();

  return db.transaction(async (tx) => {
    const [job] = await tx
      .insert(publishJob)
      .values({
        version: bundle.version,
        status: "validating",
        gitSha: bundle.gitSha ?? null,
        log: null,
        createdBy: null,
      })
      .onConflictDoUpdate({
        target: publishJob.version,
        set: {
          status: "validating",
          gitSha: bundle.gitSha ?? null,
          log: null,
          finishedAt: null,
        },
      })
      .returning({ id: publishJob.id });

    let fileCount = 0;

    for (const entry of bundle.items) {
      const [row] = await tx
        .insert(item)
        .values({
          name: entry.name,
          kind: entry.kind,
          tier: "pro",
          status: entry.status ?? "beta",
          contract: entry.contract ?? null,
          category: entry.category,
          title: entry.title,
          description: entry.description,
          descriptionZh: entry.descriptionZh ?? null,
          whenToUse: entry.whenToUse ?? null,
          whenToUseZh: entry.whenToUseZh ?? null,
        })
        .onConflictDoUpdate({
          target: item.name,
          set: {
            kind: entry.kind,
            tier: "pro",
            status: entry.status ?? "beta",
            contract: entry.contract ?? null,
            category: entry.category,
            title: entry.title,
            description: entry.description,
            descriptionZh: entry.descriptionZh ?? null,
            whenToUse: entry.whenToUse ?? null,
            whenToUseZh: entry.whenToUseZh ?? null,
            updatedAt: new Date(),
          },
        })
        .returning({ id: item.id });

      const [version] = await tx
        .insert(itemVersion)
        .values({
          itemId: row.id,
          version: bundle.version,
          gitSha: bundle.gitSha ?? null,
        })
        .onConflictDoUpdate({
          target: [itemVersion.itemId, itemVersion.version],
          set: { gitSha: bundle.gitSha ?? null },
        })
        .returning({ id: itemVersion.id });

      for (const file of entry.files) {
        await tx
          .insert(itemFile)
          .values({
            itemVersionId: version.id,
            path: file.path,
            target: file.target,
            content: file.content,
            sha256: file.sha256,
          })
          .onConflictDoUpdate({
            target: [itemFile.itemVersionId, itemFile.path],
            set: {
              target: file.target,
              content: file.content,
              sha256: file.sha256,
            },
          });
        fileCount += 1;
      }

      // 重建同一版本时清掉已删除的文件，避免旧文件继续被发放。
      await tx.delete(itemFile).where(
        and(
          eq(itemFile.itemVersionId, version.id),
          notInArray(
            itemFile.path,
            entry.files.map((file) => file.path),
          ),
        ),
      );
    }

    await tx
      .insert(release)
      .values({ version: bundle.version, manifest: bundle })
      .onConflictDoUpdate({
        target: release.version,
        set: { manifest: bundle },
      });

    await tx
      .update(publishJob)
      .set({
        status: "published",
        finishedAt: new Date(),
        log: `${bundle.items.length} 个条目，${fileCount} 个文件`,
      })
      .where(eq(publishJob.id, job.id));

    return { version: bundle.version, items: bundle.items.length, files: fileCount };
  });
}

/** 发布失败时把任务置为 failed，留下可读的错误。 */
export async function markPublishFailed(version: string, message: string) {
  const db = getDb();
  await db
    .insert(publishJob)
    .values({
      version,
      status: "failed",
      log: message.slice(0, 2000),
      createdAt: new Date(),
      finishedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: publishJob.version,
      set: { status: "failed", log: message.slice(0, 2000), finishedAt: new Date() },
    });
}
