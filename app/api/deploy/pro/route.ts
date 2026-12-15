import { createHash, timingSafeEqual } from "node:crypto";
import { recordAdminAudit } from "@/lib/admin/audit";
import {
  BundleError,
  importProBundle,
  markPublishFailed,
  type ProBundle,
} from "@/lib/pro/import";
import { embeddingModel } from "@/lib/search/embedding";
import { indexProItems } from "@/lib/search/index";

export const dynamic = "force-dynamic";

/** Pro 载荷是纯文本源码，给一个明确上限，避免异常请求打满内存。 */
const MAX_BYTES = 8 * 1024 * 1024;

function sha256(value: string) {
  return createHash("sha256").update(value).digest();
}

/**
 * CI 发布入口：`uiora-pro` 合并到 main 后由 GitHub Actions 调用。
 * 数据库不对外暴露，制品只能经这里写入；令牌来自 PRO_DEPLOY_TOKEN。
 */
export async function POST(request: Request) {
  const expected = process.env.PRO_DEPLOY_TOKEN;
  if (!expected) {
    return Response.json({ error: "部署接口未启用。" }, { status: 503 });
  }

  const header = request.headers.get("authorization") ?? "";
  const provided = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!provided || !timingSafeEqual(sha256(provided), sha256(expected))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BYTES) {
    return Response.json({ error: "载荷超过 8MB 上限。" }, { status: 413 });
  }

  let bundle: ProBundle;
  try {
    bundle = JSON.parse(raw) as ProBundle;
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const version = typeof bundle?.version === "string" ? bundle.version : "unknown";
  const gitSha = typeof bundle?.gitSha === "string" ? bundle.gitSha : null;

  try {
    const result = await importProBundle(bundle);

    // 向量索引是发布后的增强步骤：失败不回滚已入库的源码，但要在审计里留痕。
    let indexed = 0;
    let embeddingError: string | null = null;
    try {
      const embedding = await indexProItems(bundle.items.map((entry) => entry.name));
      indexed = embedding.indexed;
    } catch (error) {
      embeddingError = error instanceof Error ? error.message : String(error);
      console.error("Pro embedding 索引失败：", embeddingError);
    }

    await recordAdminAudit({
      actorId: null,
      action: "publish_pro",
      target: `release:${result.version}`,
      diff: {
        items: result.items,
        files: result.files,
        gitSha,
        embeddingModel: embeddingModel(),
        indexed,
        ...(embeddingError ? { embeddingError: embeddingError.slice(0, 300) } : {}),
      },
    });
    return Response.json({
      ok: true,
      ...result,
      embedding: { model: embeddingModel(), indexed },
      ...(embeddingError ? { embeddingWarning: "向量索引失败，详见审计日志。" } : {}),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (error instanceof BundleError) {
      return Response.json({ error: message }, { status: 400 });
    }
    // 校验通过但写入失败时也要留下 failed 记录，管理端能直接看到原因。
    await markPublishFailed(version, message).catch(() => undefined);
    await recordAdminAudit({
      actorId: null,
      action: "publish_pro_failed",
      target: `release:${version}`,
      diff: { message: message.slice(0, 500), gitSha },
    }).catch(() => undefined);
    return Response.json({ error: "发布写入失败。" }, { status: 500 });
  }
}

export function GET() {
  return new Response("Method Not Allowed. Publish with POST.", {
    status: 405,
    headers: { allow: "POST" },
  });
}