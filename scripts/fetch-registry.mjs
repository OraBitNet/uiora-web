/**
 * 拉取线上 registry 产物
 * ---------------------------------------------------------------------------
 * 站点不再检出 uiora 仓库：组件源码、registry.ts 与分发接口都从线上产物还原。
 * 产物地址由 UIORA_REGISTRY_URL 指定，默认生产地址；本地构建可指向静态服务。
 *
 *   npm run fetch:registry                                  # 拉取并生成 registry/
 *   UIORA_REGISTRY_URL=http://localhost:8081 npm run fetch:registry
 *   node scripts/fetch-registry.mjs --check                 # 只比对本地 registry/ 与缓存
 *
 * 网络失败时回退到 .registry-cache/ 中上一次成功下载的内容。缓存目录不进版本库，
 * CI 可以持久化它，避免每次构建都全量下载。
 */
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DEST = path.join(ROOT, "registry");
const CACHE = path.join(ROOT, ".registry-cache");
const STAMP = path.join(DEST, ".sync.json");
const BASE = (
  process.env.UIORA_REGISTRY_URL ?? "https://registry.orabit.net"
).replace(/\/+$/, "");
const checkOnly = process.argv.includes("--check");
const CONCURRENCY = 12;

async function exists(target) {
  try {
    return Boolean(await stat(target));
  } catch {
    return false;
  }
}

async function walk(dir, base = dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full, base)));
      continue;
    }
    if (entry.name === ".sync.json") continue;
    files.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return files;
}

async function fetchText(name, allowNetwork) {
  const cached = await readFile(path.join(CACHE, name), "utf8").catch(
    () => null,
  );

  if (!allowNetwork) {
    if (cached === null) {
      throw new Error(
        `缓存缺少 ${name}，请先联网运行一次 npm run fetch:registry。`,
      );
    }
    return cached;
  }

  try {
    const response = await fetch(`${BASE}/r/${name}`, {
      headers: { "cache-control": "no-cache" },
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const text = await response.text();
    JSON.parse(text);
    await mkdir(CACHE, { recursive: true });
    await writeFile(path.join(CACHE, name), text);
    return text;
  } catch (error) {
    if (cached === null) {
      throw new Error(`无法获取 ${BASE}/r/${name}：${error.message}`);
    }
    console.warn(`[fetch] ${name} 下载失败（${error.message}），改用本地缓存。`);
    return cached;
  }
}

async function collect(allowNetwork) {
  const index = JSON.parse(await fetchText("registry.json", allowNetwork));
  if (!Array.isArray(index.items) || index.items.length === 0) {
    throw new Error("registry.json 没有 items，请确认线上产物完整。");
  }

  const meta = JSON.parse(await fetchText("registry-meta.json", allowNetwork));
  if (typeof meta.registrySource !== "string") {
    throw new Error(
      "registry-meta.json 缺少 registrySource，说明线上产物由旧版 uiora 生成，请先重新部署。",
    );
  }

  const names = [...new Set(index.items.map((item) => item.name))];
  const files = new Map([["registry.ts", meta.registrySource]]);

  for (let start = 0; start < names.length; start += CONCURRENCY) {
    const chunk = names.slice(start, start + CONCURRENCY);
    const payloads = await Promise.all(
      chunk.map(async (name) => {
        const text = await fetchText(`${name}.json`, allowNetwork);
        return [name, JSON.parse(text)];
      }),
    );

    for (const [name, item] of payloads) {
      for (const file of item.files ?? []) {
        const relative = file.path.replace(/^registry[\\/]/, "");
        if (typeof file.content !== "string") {
          throw new Error(`${name}.json 中 ${file.path} 缺少 content。`);
        }
        files.set(relative, file.content);
      }
    }
  }

  return { names, files };
}

async function check() {
  if (!(await exists(DEST))) {
    console.error("registry/ 尚未生成，请先运行 npm run fetch:registry。");
    process.exit(1);
  }

  const { names, files } = await collect(false);
  const expected = [...files.keys()].sort();
  const actual = (await walk(DEST)).sort();
  const missing = expected.filter((file) => !actual.includes(file));
  const extra = actual.filter((file) => !expected.includes(file));
  const changed = [];

  for (const file of expected) {
    if (!actual.includes(file)) continue;
    const [wanted, current] = await Promise.all([
      Promise.resolve(files.get(file)),
      readFile(path.join(DEST, file), "utf8"),
    ]);
    if (wanted !== current) changed.push(file);
  }

  if (missing.length || extra.length || changed.length) {
    console.error("registry/ 与缓存产物不一致：");
    for (const file of missing) console.error(`  缺少 ${file}`);
    for (const file of extra) console.error(`  多余 ${file}`);
    for (const file of changed) console.error(`  内容不同 ${file}`);
    process.exit(1);
  }

  console.log(
    `registry/ 与缓存一致：${actual.length} 个文件，${names.length} 个 item。`,
  );
}

async function sync() {
  const { names, files } = await collect(true);

  for (const [relative, content] of files) {
    const target = path.join(DEST, relative);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, content);
  }

  for (const file of await walk(DEST).catch(() => [])) {
    if (!files.has(file)) {
      await rm(path.join(DEST, file), { force: true });
    }
  }

  await writeFile(
    STAMP,
    `${JSON.stringify(
      {
        source: BASE,
        fetchedAt: new Date().toISOString(),
        itemNames: names,
      },
      null,
      2,
    )}\n`,
  );

  console.log(`registry/ 已生成：${files.size} 个文件 ← ${BASE}/r`);
}

try {
  if (checkOnly) {
    await check();
  } else {
    await sync();
  }
} catch (error) {
  console.error(`[fetch] ${error.message}`);
  process.exit(1);
}