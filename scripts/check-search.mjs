/**
 * 检索评测（进 CI 的质量闸门）
 * ---------------------------------------------------------------------------
 * 读取 content/search-eval.json 的意图 → 组件样本，用与 MCP search_components
 * 相同的检索链路排序，统计 Hit@3 与 MRR。默认本地哈希向量，CI 无需
 * 数据库或外部 API；低于阈值直接失败。
 *
 *   npm run check:search
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { libraryItems, registry } from "../content/generated/registry.ts";
import { searchItems } from "../lib/search/items.ts";

// 评测必须离线且可复现：即使 shell 里配置了远程 embedding，也强制走本地哈希向量。
process.env.EMBEDDING_PROVIDER = "";
process.env.EMBEDDING_API_KEY = "";

const MIN_CASES = 30;
const MAX_CASES = 50;
const HIT_AT = 3;
const MIN_HIT_RATE = 0.98;

const ROOT = process.cwd();
const dataset = JSON.parse(
  await readFile(path.join(ROOT, "content", "search-eval.json"), "utf8"),
);
const cases = Array.isArray(dataset.cases) ? dataset.cases : [];

const problems = [];
if (cases.length < MIN_CASES || cases.length > MAX_CASES) {
  problems.push(`评测集必须有 ${MIN_CASES}–${MAX_CASES} 条，当前 ${cases.length} 条。`);
}

const known = new Set(registry.map((item) => item.name));
for (const [index, entry] of cases.entries()) {
  if (typeof entry?.query !== "string" || entry.query.trim() === "") {
    problems.push(`第 ${index + 1} 条缺少 query。`);
    continue;
  }
  if (!Array.isArray(entry.expect) || entry.expect.length === 0) {
    problems.push(`第 ${index + 1} 条缺少 expect。`);
    continue;
  }
  for (const name of entry.expect) {
    if (!known.has(name)) problems.push(`第 ${index + 1} 条期望的组件不存在：${name}`);
  }
}

if (problems.length > 0) {
  console.error(`检索评测集校验失败：\n${problems.map((item) => `  - ${item}`).join("\n")}`);
  process.exit(1);
}

let hits = 0;
let reciprocalRank = 0;
const misses = [];

for (const entry of cases) {
  const results = await searchItems(libraryItems, entry.query, 8);
  const rank = results.findIndex((result) => entry.expect.includes(result.item.name));
  if (rank >= 0 && rank < HIT_AT) {
    hits += 1;
    reciprocalRank += 1 / (rank + 1);
  } else {
    misses.push({
      query: entry.query,
      expect: entry.expect,
      actual: results.slice(0, HIT_AT).map((result) => result.item.name),
      rank: rank >= 0 ? rank + 1 : null,
    });
  }
}

const hitRate = hits / cases.length;
const mrr = reciprocalRank / cases.length;

console.log(`检索评测: ${hits}/${cases.length} 命中（Hit@${HIT_AT} ${(hitRate * 100).toFixed(1)}%）`);
console.log(`MRR: ${mrr.toFixed(3)}`);
for (const miss of misses) {
  console.log(
    `  未命中 "${miss.query}"：期望 ${miss.expect.join(" / ")}，实际 ${miss.actual.join(" / ") || "无结果"}${
      miss.rank ? `（期望排第 ${miss.rank}）` : ""
    }`,
  );
}

if (hitRate < MIN_HIT_RATE) {
  console.error(
    `检索命中率 ${(hitRate * 100).toFixed(1)}% 低于阈值 ${(MIN_HIT_RATE * 100).toFixed(1)}%。`,
  );
  process.exit(1);
}
