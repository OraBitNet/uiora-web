/**
 * 把 Pro 发布载荷推送到站点
 * ---------------------------------------------------------------------------
 * 载荷由 `uiora-pro` 的 `npm run bundle:build` 生成。本脚本只负责传输，
 * 校验与写库都在 `/api/deploy/pro` 里完成，CI 与人工走同一条路径。
 *
 *   PRO_DEPLOY_URL=https://ui.orabit.net PRO_DEPLOY_TOKEN=... \
 *     npm run deploy:pro -- ../uiora-pro/dist/pro-bundle.json
 *
 *   npm run deploy:pro -- <file> [--url https://...] [--token ...]
 */
import { readFile } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const bundleArg = args.find((value) => !value.startsWith("--"));
const urlFlag = args.indexOf("--url");
const tokenFlag = args.indexOf("--token");

const file = path.resolve(process.cwd(), bundleArg ?? "../uiora-pro/dist/pro-bundle.json");
const baseUrl = (
  (urlFlag >= 0 ? args[urlFlag + 1] : process.env.PRO_DEPLOY_URL) ?? ""
).replace(/\/+$/, "");
const token = tokenFlag >= 0 ? args[tokenFlag + 1] : process.env.PRO_DEPLOY_TOKEN;

if (!baseUrl) {
  console.error("缺少站点地址：设置 PRO_DEPLOY_URL 或传 --url。");
  process.exit(1);
}
if (!token) {
  console.error("缺少部署令牌：设置 PRO_DEPLOY_TOKEN 或传 --token。");
  process.exit(1);
}

const bundle = JSON.parse(await readFile(file, "utf8"));
const response = await fetch(`${baseUrl}/api/deploy/pro`, {
  method: "POST",
  headers: {
    "content-type": "application/json",
    authorization: `Bearer ${token}`,
  },
  body: JSON.stringify(bundle),
});

const text = await response.text();
if (!response.ok) {
  console.error(`部署失败（HTTP ${response.status}）：${text}`);
  process.exit(1);
}

const result = JSON.parse(text);
console.log(
  `部署完成：版本 ${result.version}，${result.items} 个条目，${result.files} 个文件。`,
);
if (result.embedding) {
  console.log(`向量索引：${result.embedding.indexed} 个条目（${result.embedding.model}）。`);
}
if (result.embeddingWarning) {
  console.warn(result.embeddingWarning);
}