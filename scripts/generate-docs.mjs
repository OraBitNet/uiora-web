/**
 * 生成文档数据（Props、签名快照、示例代码）
 * ---------------------------------------------------------------------------
 * 数据源是已发布的 registry 产物：`/r/<name>.json` 内含组件源码。Props 与签名
 * 由 TypeScript Compiler API 提取；示例代码从 `uiora/preview/demos/<name>.tsx`
 * 的渲染树序列化，站点不再手写示例代码。
 *
 *   npm run generate:docs
 *   npm run generate:docs -- --check   # 只校验生成物是否最新，不写盘
 *
 * 本地默认读 ../uiora/public/r；可用 UIORA_REGISTRY_URL 指向线上产物。
 */
import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import ts from "typescript";
import { buildComponentExamples } from "./lib/component-examples.mjs";
import { extractDocs } from "./lib/props-extractor.mjs";

const ROOT = process.cwd();
const LOCAL_DIR = path.resolve(ROOT, "..", "uiora", "public", "r");
const DEMO_DIR = path.resolve(ROOT, "..", "uiora", "preview", "demos");
const BASE = (process.env.UIORA_REGISTRY_URL ?? "").replace(/\/+$/, "");
const CHECK = process.argv.includes("--check");
const GENERATED = path.join(ROOT, "content", "generated");
const ITEM_DOCS = path.join(ROOT, "content", "item-docs");
const DOC_KINDS = ["component", "block", "screen", "ai"];

async function readJson(name) {
  if (!BASE) {
    return JSON.parse(await readFile(path.join(LOCAL_DIR, name), "utf8"));
  }
  const response = await fetch(`${BASE}/r/${name}`, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`无法获取 ${BASE}/r/${name}：HTTP ${response.status}`);
  return response.json();
}

async function readItem(name) {
  return readJson(`${name}.json`);
}

async function mapLimit(items, limit, task) {
  const results = new Array(items.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await task(items[index], index);
    }
  });
  await Promise.all(workers);
  return results;
}

function pickEntryFile(files, itemName) {
  const tsx = files.filter((file) => file.path.endsWith(".tsx"));
  return (
    tsx.find((file) => path.basename(file.path) === `${itemName}.tsx`) ??
    tsx[0] ??
    null
  );
}

/** 从渲染树的 JSX 表达式还原示例代码：保留元素与属性，去掉外层缩进。 */
function dedent(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  while (lines.length > 0 && lines[0].trim() === "") lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === "") lines.pop();
  if (lines.length <= 1) return lines.join("\n");
  // 首行从节点起点开始，天然没有缩进；续行的公共缩进按最小值统一去掉。
  const indents = lines
    .slice(1)
    .filter((line) => line.trim() !== "")
    .map((line) => (line.match(/^\s*/) ?? [""])[0].length);
  const min = indents.length > 0 ? Math.min(...indents) : 0;
  return [lines[0], ...lines.slice(1).map((line) => line.slice(min))].join("\n");
}

function serializeRenderTree(expression, sourceFile) {
  let node = expression;
  while (ts.isParenthesizedExpression(node)) node = node.expression;
  const text = dedent(node.getText(sourceFile)).trim();
  return text.replace(/;$/, "");
}

function extractDemoCodes(source, fileName) {
  const sourceFile = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const codes = {};

  const takeFunction = (name, fn) => {
    if (!fn.body) return;
    const returned = fn.body.statements.find((statement) => ts.isReturnStatement(statement));
    if (!returned?.expression) return;
    codes[name] = serializeRenderTree(returned.expression, sourceFile);
  };

  for (const statement of sourceFile.statements) {
    const exported = statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);
    if (!exported) continue;
    if (ts.isFunctionDeclaration(statement) && statement.name) {
      takeFunction(statement.name.text, statement);
    }
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name) || !declaration.initializer) continue;
        if (ts.isArrowFunction(declaration.initializer) || ts.isFunctionExpression(declaration.initializer)) {
          takeFunction(declaration.name.text, declaration.initializer);
        }
      }
    }
  }
  return codes;
}

async function loadDemoCodes(index) {
  try {
    const files = (await readdir(DEMO_DIR)).filter((file) => file.endsWith(".tsx"));
    const wanted = new Set(index.items.map((item) => item.name));
    const entries = await Promise.all(
      files
        .filter((file) => wanted.has(file.replace(/\.tsx$/, "")))
        .map(async (file) => {
          const slug = file.replace(/\.tsx$/, "");
          const source = await readFile(path.join(DEMO_DIR, file), "utf8");
          return [slug, extractDemoCodes(source, file)];
        }),
    );
    const items = Object.fromEntries(entries.sort(([a], [b]) => a.localeCompare(b)));
    return { source: "uiora/preview/demos", items };
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

async function loadComponentExamples(index) {
  const styles = new Map();
  const readStyles = (file) => {
    if (!styles.has(file)) {
      const css = readFile(path.join(DEMO_DIR, file), "utf8").catch((cause) => {
        throw new Error(`无法读取演示样式：${file}`, { cause });
      });
      styles.set(file, css);
    }
    return styles.get(file);
  };
  try {
    const files = (await readdir(DEMO_DIR)).filter((file) => file.endsWith(".tsx"));
    const wanted = new Set(
      index.items.filter((item) => item.type === "registry:ui").map((item) => item.name),
    );
    const entries = await Promise.all(
      files
        .filter((file) => wanted.has(file.replace(/\.tsx$/, "")))
        .map(async (file) => {
          const slug = file.replace(/\.tsx$/, "");
          const item = index.items.find((entry) => entry.name === slug);
          const source = await readFile(path.join(DEMO_DIR, file), "utf8");
          return [slug, await buildComponentExamples(source, file, item, readStyles)];
        }),
    );
    const items = Object.fromEntries(entries.sort(([a], [b]) => a.localeCompare(b)));
    return { source: "uiora/preview/demos", items };
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

let index;
try {
  index = await readJson("registry.json");
} catch (error) {
  if (CHECK && !BASE && error.code === "ENOENT") {
    // 单独检出 uiora-web 时没有 uiora 产物；此时只做已提交生成物的覆盖校验。
    console.log("未找到 ../uiora/public/r，跳过生成物新鲜度校验。");
    process.exit(0);
  }
  throw error;
}
const components = index.items.filter(
  (item) => item.type === "registry:ui" || item.type === "registry:block",
);

const extracted = await mapLimit(components, 8, async (item) => {
  try {
    const payload = await readItem(item.name);
    const entry = pickEntryFile(payload.files ?? [], item.name);
    if (!entry) return { name: item.name, error: "没有 .tsx 源码文件" };
    return { name: item.name, docs: extractDocs(entry.content, entry.path, item.name) };
  } catch (error) {
    return { name: item.name, error: error instanceof Error ? error.message : String(error) };
  }
});

const failures = extracted.filter((entry) => entry.error);
if (failures.length > 0) {
  console.error(
    `以下条目无法提取 Props：\n${failures.map((entry) => `  - ${entry.name}: ${entry.error}`).join("\n")}`,
  );
  process.exit(1);
}

const propsItems = {};
const signatureItems = {};
for (const { name, docs } of extracted.sort((a, b) => a.name.localeCompare(b.name))) {
  propsItems[name] = {
    typeName: docs.typeName,
    props: docs.props,
    interfaces: docs.interfaces,
  };
  signatureItems[name] = {
    typeName: docs.typeName,
    props: docs.props
      .filter((prop) => prop.name !== "...props")
      .map((prop) => ({ name: prop.name, type: prop.type, required: prop.required })),
  };
}

async function loadItemDocKeys() {
  const keys = [];
  for (const kind of DOC_KINDS) {
    let entries;
    try {
      entries = await readdir(path.join(ITEM_DOCS, kind), { withFileTypes: true });
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith(".ts")) {
        keys.push(`${kind}/${entry.name.replace(/\.ts$/, "")}`);
      }
    }
  }
  return keys.sort((left, right) => {
    const [leftKind, leftName] = left.split("/");
    const [rightKind, rightName] = right.split("/");
    return (
      DOC_KINDS.indexOf(leftKind) - DOC_KINDS.indexOf(rightKind) ||
      leftName.localeCompare(rightName)
    );
  });
}

function renderLoaders(name, entries) {
  return [
    `export const ${name} = {`,
    ...entries.map(({ key, importer }) => `  ${JSON.stringify(key)}: () => import(${JSON.stringify(importer)}),`),
    "} as const;",
  ].join("\n");
}

async function collectFiles(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectFiles(target)));
    if (entry.isFile()) files.push(target);
  }
  return files;
}

const demoCodes = await loadDemoCodes(index);
const componentExamples = await loadComponentExamples(index);

const outputs = new Map();
const docKeys = await loadItemDocKeys();
const generatedPropLoaders = [];
for (const key of docKeys) {
  const name = key.slice(key.indexOf("/") + 1);
  if (!propsItems[name]) continue;
  generatedPropLoaders.push({
    key,
    importer: `./props/${key}.json`,
  });
  outputs.set(
    path.join(GENERATED, "props", `${key}.json`),
    `${JSON.stringify(propsItems[name], null, 2)}\n`,
  );
}
const manifest = `/**
 * 本文件由 scripts/generate-docs.mjs 生成，请勿手工修改。
 * 每个条目单独加载人工文档与源码 Props，避免详情页引入全量数据。
 */

${renderLoaders(
  "itemDocsLoaders",
  docKeys.map((key) => ({
    key,
    importer: `@/content/item-docs/${key}`,
  })),
)}

${renderLoaders("generatedPropsLoaders", generatedPropLoaders)}
`;
outputs.set(path.join(GENERATED, "item-docs.ts"), manifest);
outputs.set(
  path.join(GENERATED, "signatures.json"),
  `${JSON.stringify(
    {
      items: signatureItems,
    },
    null,
    2,
  )}\n`,
);
if (demoCodes) {
  outputs.set(
    path.join(GENERATED, "examples.json"),
    `${JSON.stringify(demoCodes, null, 2)}\n`,
  );
}
if (componentExamples) {
  outputs.set(
    path.join(GENERATED, "component-examples.json"),
    `${JSON.stringify(componentExamples, null, 2)}\n`,
  );
}

let stale = 0;
for (const [file, serialized] of outputs) {
  let current = null;
  try {
    current = await readFile(file, "utf8");
  } catch {
    current = null;
  }
  if (current === serialized) continue;
  stale += 1;
  if (CHECK) {
    console.error(`生成物已过期：${path.relative(ROOT, file)}，请运行 npm run generate:docs。`);
  } else {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, serialized);
    console.log(`生成 ${path.relative(ROOT, file)}`);
  }
}

const expectedPropFiles = new Set(
  generatedPropLoaders.map(({ key }) => path.join(GENERATED, "props", `${key}.json`)),
);
const existingPropFiles = (await collectFiles(path.join(GENERATED, "props"))).filter((file) =>
  file.endsWith(".json"),
);
for (const file of existingPropFiles) {
  if (expectedPropFiles.has(file)) continue;
  stale += 1;
  if (CHECK) {
    console.error(`过期生成物：${path.relative(ROOT, file)}，请运行 npm run generate:docs。`);
  } else {
    await unlink(file);
    console.log(`删除 ${path.relative(ROOT, file)}`);
  }
}

const obsoleteProps = path.join(GENERATED, "props.json");
try {
  await readFile(obsoleteProps);
  stale += 1;
  if (CHECK) {
    console.error(`过期生成物：${path.relative(ROOT, obsoleteProps)}，请运行 npm run generate:docs。`);
  } else {
    await unlink(obsoleteProps);
    console.log(`删除 ${path.relative(ROOT, obsoleteProps)}`);
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

if (CHECK) {
  if (stale > 0) process.exit(1);
  console.log(`文档生成物 OK: ${components.length} 个组件，Props/签名/示例均为最新。`);
} else {
  console.log(`文档生成完成: ${components.length} 个组件。`);
}
