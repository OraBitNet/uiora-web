/**
 * 文档覆盖校验（生成后校验）
 * ---------------------------------------------------------------------------
 * registry 自身的一致性由 uiora 仓库的 check:registry 负责；本脚本只管站点侧：
 * 1. 每个可浏览条目在 content/item-docs/<kind>/<name>.ts 中都必须有文档模块，
 *    registry:ui 组件还必须提供 Props 与 A11y；
 * 2. 文案里的 prop 必须能在源码签名中找到（Props 接口删除字段时这里会失败）；
 * 3. 每个示例的代码都必须来自 content/generated/examples.json（渲染树序列化）。
 * 4. 每个 block 都必须在 content/block-examples/ 中提供完整、可解析的接入示例。
 * 5. 每个 registry:ui 组件都必须在 content/generated/component-examples.json
 *    中提供完整、可运行、无站点样式依赖的示例。
 *
 *   npm run check:content
 */
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";
import ts from "typescript";
import { blockCodeExamples } from "../content/block-examples/index.ts";
import {
  KIND_ORDER,
  componentItems,
  kindCounts,
  libraryItems,
  registry,
} from "../content/generated/registry.ts";

const ROOT = process.cwd();
const problems = [];
const fail = (message) => problems.push(message);

const components = libraryItems.filter((item) => item.type === "registry:ui");
const blocks = libraryItems.filter((item) => item.kind === "block");
const names = new Set();
if (!isDeepStrictEqual(KIND_ORDER, ["component", "block", "screen", "ai"])) {
  fail("站点必须按组件、区块、屏幕和 AI 排列，保留空入口");
}
for (const item of registry) {
  if (names.has(item.name)) fail(`${item.name}: 注册名称重复`);
  names.add(item.name);
  if ("category" in item || "tier" in item || !KIND_ORDER.includes(item.kind)) {
    fail(`${item.name}: 注册表仅使用 kind，请重新生成站点清单`);
  }
}
for (const item of registry) {
  for (const dependency of item.registryDependencies) {
    if (!dependency.startsWith("@uiora/") || !names.has(dependency.slice("@uiora/".length))) {
      fail(`${item.name}: 注册依赖无效 ${dependency}`);
    }
  }
}
const visible = registry.filter((item) => ["registry:ui", "registry:block"].includes(item.type));
if (!isDeepStrictEqual(visible, libraryItems)) fail("可浏览条目与完整清单不一致");
for (const item of libraryItems) {
  if (item.preview?.entry !== `${item.name}.js` || !item.preview.revision) {
    fail(`${item.name}: 预览条目与安装名不符或缺少版本标记`);
  }
}
const ordered = KIND_ORDER.flatMap((kind) =>
  registry.filter((item) => item.kind === kind).map((item) => item.name).sort(),
);
if (registry.some((item, i) => item.name !== ordered[i])) fail("站点清单应按 kind 和名称排列");

if (components.length === 0) {
  fail("缺少 registry:ui 条目，请运行 npm run generate:registry。");
}

let examplesSource = "";
const itemDocsRoot = path.join(ROOT, "content", "item-docs");
const itemDocs = new Map();

for (const kind of KIND_ORDER) {
  let kindDirectory;
  try {
    kindDirectory = await readdir(path.join(itemDocsRoot, kind), { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") continue;
    throw error;
  }
  for (const entry of kindDirectory) {
    if (!entry.isFile() || !entry.name.endsWith(".ts")) continue;
    const name = entry.name.replace(/\.ts$/, "");
    const item = libraryItems.find((candidate) => candidate.kind === kind && candidate.name === name);
    const key = `${kind}/${name}`;
    if (!item) {
      fail(`${key}: content/item-docs 中的条目不在 libraryItems 中`);
      continue;
    }
    try {
      const module = await import(pathToFileURL(path.join(itemDocsRoot, kind, entry.name)).href);
      const docs = module.default;
      if (!docs || typeof docs !== "object" || Array.isArray(docs)) {
        fail(`${key}: 文档模块必须以 ItemDocs 对象作为 default export`);
        continue;
      }
      itemDocs.set(key, { item, docs });
    } catch (error) {
      fail(`${key}: 无法读取文档模块：${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

for (const item of libraryItems) {
  const key = `${item.kind}/${item.name}`;
  const entry = itemDocs.get(key);
  if (!entry) {
    fail(`${key}: 缺少 content/item-docs/${key}.ts`);
    continue;
  }
  if (item.type === "registry:ui" && !Array.isArray(entry.docs.props)) {
    fail(`${key}: registry:ui 条目缺少 props 文案`);
  }
  if (!Array.isArray(entry.docs.a11y)) {
    fail(`${key}: 缺少 a11y 文案`);
  }
}

const loaderManifestPath = path.join(ROOT, "content", "generated", "item-docs.ts");
let loaderManifest = "";
try {
  loaderManifest = await readFile(loaderManifestPath, "utf8");
} catch {
  fail("content/generated/item-docs.ts 不存在，请运行 npm run generate:docs。");
}
const mappedLoaderKeys = new Set(
  [...loaderManifest.matchAll(/^\s+"([^"]+)": \(\) => import\(/gm)].map((match) => match[1]),
);
for (const key of mappedLoaderKeys) {
  if (!itemDocs.has(key)) fail(`${key}: content/generated/item-docs.ts 含未知条目加载器`);
}
for (const key of itemDocs.keys()) {
  if (
    !loaderManifest.includes(
      `"${key}": () => import("@/content/item-docs/${key}")`,
    )
  ) {
    fail(`${key}: content/generated/item-docs.ts 缺少人工文档加载器`);
  }
  if (
    !loaderManifest.includes(
      `"${key}": () => import("./props/${key}.json")`,
    )
  ) {
    fail(`${key}: content/generated/item-docs.ts 缺少生成 Props 加载器`);
  }
}

// 示例模块由 components/site/examples.tsx 汇总。
const examplesDir = path.join(ROOT, "components", "site", "examples");

try {
  const exampleFiles = (await readdir(examplesDir)).filter((name) => name.endsWith(".tsx"));
  const [barrel, ...parts] = await Promise.all([
    readFile(path.join(ROOT, "components", "site", "examples.tsx"), "utf8"),
    ...exampleFiles.map((name) => readFile(path.join(examplesDir, name), "utf8")),
  ]);
  examplesSource = [barrel, ...parts].join("\n");
} catch (error) {
  console.error("无法读取 components/site/examples/。");
  throw error;
}

for (const item of components) {
  const entry = new RegExp(`\\n  "?${item.name}"?: \\[`);
  if (!entry.test(examplesSource)) {
    fail(`${item.name}: components/site/examples.tsx 缺少 EXAMPLE.${item.name}`);
  }
}

// ---------------------------------------------------------------------------
// 生成数据：Props 签名与示例代码
// ---------------------------------------------------------------------------
async function readGenerated(name) {
  try {
    return JSON.parse(await readFile(path.join(ROOT, "content", "generated", name), "utf8"));
  } catch {
    fail(`content/generated/${name} 不存在，请运行 npm run generate:docs。`);
    return { items: {} };
  }
}

const generatedExamples = await readGenerated("examples.json");
const generatedComponentExamples = await readGenerated("component-examples.json");
const changelog = await readGenerated("changelog.json");
for (const release of changelog.releases) {
  if ("tier" in release) fail(`${release.id}: 更新日志含已移除的分层字段`);
  for (const change of release.changes) {
    if ("tier" in change) fail(`${release.id}/${change.item}: 变更含已移除的分层字段`);
    if (change.action === "reinstall" && !names.has(change.item)) {
      fail(`${release.id}: 未知重装条目 ${change.item}`);
    }
  }
}

const generatedPropsCache = new Map();
async function generatedPropsFor(item) {
  const key = `${item.kind}/${item.name}`;
  if (generatedPropsCache.has(key)) return generatedPropsCache.get(key);
  const relative = `content/generated/props/${key}.json`;
  let generated = null;
  try {
    generated = JSON.parse(await readFile(path.join(ROOT, relative), "utf8"));
  } catch {
    fail(`${key}: ${relative} 不存在或无法解析，请运行 npm run generate:docs。`);
  }
  generatedPropsCache.set(key, generated);
  return generated;
}

for (const item of components) {
  const generated = await generatedPropsFor(item);
  if (!generated) {
    continue;
  }
  if (generated.props.length === 0) {
    fail(`${item.name}: 源码中没有可提取的 Props（检查 Props 接口是否导出）。`);
  }
}

/** 收集某个组件所有 Props 接口的成员名，供文案行与源码签名对账。 */
async function memberNames(item) {
  const interfaces = (await generatedPropsFor(item))?.interfaces ?? {};
  const names = new Set();
  let hasHeritage = false;
  for (const entry of Object.values(interfaces)) {
    for (const member of entry.members ?? []) names.add(member.name);
    if ((entry.heritage ?? []).length > 0) hasHeritage = true;
  }
  return { names, hasHeritage };
}

const PASSTHROUGH_ROWS = new Set(["className", "style", "ref", "children", "key"]);

for (const { item, docs } of itemDocs.values()) {
  const rows = Array.isArray(docs.props) ? docs.props : [];
  const generatedRows = (await generatedPropsFor(item))?.props ?? [];
  const { names, hasHeritage } = await memberNames(item);
  for (const row of rows) {
    const exact = generatedRows.find((prop) => prop.name === row.name);
    if (exact && row.type !== undefined) {
      fail(`${item.kind}/${item.name}: props.${row.name}.type 重复了源码类型，请从人工文档删除。`);
    }
    if (exact?.defaultValue !== undefined && row.defaultNote !== undefined) {
      fail(
        `${item.kind}/${item.name}: props.${row.name}.defaultNote 重复了源码默认值，请从人工文档删除。`,
      );
    }
    if (!exact && (typeof row.type !== "string" || row.type.trim() === "")) {
      fail(
        `${item.kind}/${item.name}: props.${row.name} 不是源码精确属性行，必须提供展示 type。`,
      );
    }
    if (row.name.startsWith("...") || row.name.startsWith("…")) continue;
    if (PASSTHROUGH_ROWS.has(row.name)) continue;
    if (row.name.includes("(")) continue;
    // 单独一行说明某个导出类型（如 ToastOptions、BillingPrice），不是属性行。
    if (/^[A-Z][A-Za-z0-9]*$/.test(row.name)) continue;

    const composite = row.name.includes(" / ") || /[\s.·]/.test(row.name);
    const candidates = row.name
      .split(" / ")
      .flatMap((part) => {
        const trimmed = part.trim();
        const words = trimmed.split(/[\s.·]+/).filter(Boolean);
        return [trimmed, words.at(-1)].filter(Boolean);
      });
    const found = candidates.some((candidate) => names.has(candidate));
    if (found) continue;
    // 继承自 Radix / HTML 属性的行不在源码 own members 里，允许保留。
    if (hasHeritage) continue;
    // 子组件 / 组合行是人工分组，不在主接口签名中，缺失时不阻断发布。
    if (composite) continue;
    fail(
      `${item.kind}/${item.name}: props.${row.name} 在最新源码签名中不存在（可能是删除了字段）。`,
    );
  }
}

// 示例代码：每个示例引用的 demo 都必须在生成物里有对应代码。
function collectDemoReferences(source, fileName) {
  const sourceFile = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const references = [];
  const visit = (node) => {
    if (ts.isPropertyAssignment(node) && node.name.getText(sourceFile) === "demo" && ts.isStringLiteral(node.initializer)) {
      // 找到所在示例对象，再向上找组件对象键。
      let current = node.parent;
      while (current && !ts.isArrayLiteralExpression(current)) current = current.parent;
      let list = current?.parent;
      while (list && !ts.isPropertyAssignment(list)) list = list.parent;
      const component = list?.name?.getText(sourceFile).replace(/^"|"$/g, "");
      if (component) references.push({ component, demo: node.initializer.text });
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return references;
}

const exampleFiles = (await readdir(examplesDir)).filter((name) => name.endsWith(".tsx"));
for (const file of exampleFiles) {
  const source = await readFile(path.join(examplesDir, file), "utf8");
  for (const reference of collectDemoReferences(source, file)) {
    const codes = generatedExamples.items?.[reference.component];
    if (!codes?.[reference.demo]) {
      fail(
        `${reference.component}: 示例「${reference.demo}」缺少生成代码，请确认 uiora/preview/demos/${reference.component}.tsx 导出了同名演示并重新运行 npm run generate:docs。`,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 区块示例：Blocks 详情页的 Code 标签与 Markdown 的 Code 章节必须提供完整
// 页面示例，而不是渲染树序列化出的两行组件调用。
// ---------------------------------------------------------------------------
for (const item of blocks) {
  const example = blockCodeExamples[item.name];
  if (!example) {
    fail(`${item.name}: content/block-examples/ 缺少完整接入示例。`);
    continue;
  }
  for (const field of ["filename", "summary", "usage", "code"]) {
    if (typeof example[field] !== "string" || example[field].trim() === "") {
      fail(`${item.name}: block 示例的 ${field} 不能为空。`);
    }
  }
  if (!example.code || example.code.split("\n").length < 30) {
    fail(`${item.name}: block 示例的 code 至少需要 30 行，确保是完整页面而不是片段。`);
  }
  const expectedImport = `@/components/uiora/blocks/${item.name}/${item.name}`;
  if (example.code && !example.code.includes(expectedImport)) {
    fail(`${item.name}: block 示例必须从 ${expectedImport} 导入区块组件。`);
  }
  const sourceFile = ts.createSourceFile(
    example.filename || `${item.name}.tsx`,
    example.code || "",
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const diagnostics = sourceFile.parseDiagnostics ?? [];
  if (diagnostics.length > 0) {
    const detail = diagnostics
      .slice(0, 3)
      .map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, " "))
      .join("；");
    fail(`${item.name}: block 示例代码无法解析：${detail}`);
  }
}

for (const name of Object.keys(blockCodeExamples)) {
  if (!blocks.some((item) => item.name === name)) {
    fail(`content/block-examples/: ${name} 不是 registry 中的 block。`);
  }
}

const VALUE_GLOBALS = new Set([
  "React",
  "Fragment",
  "window",
  "document",
  "console",
  "Math",
  "Number",
  "String",
  "Boolean",
  "Array",
  "Object",
  "JSON",
  "Date",
  "Promise",
  "Set",
  "Map",
  "Intl",
  "RegExp",
  "Error",
  "URL",
  "URLSearchParams",
  "FormData",
  "File",
  "FileReader",
  "Blob",
  "Image",
  "Audio",
  "fetch",
  "performance",
  "localStorage",
  "sessionStorage",
  "crypto",
  "navigator",
  "location",
  "structuredClone",
  "queueMicrotask",
  "setTimeout",
  "clearTimeout",
  "setInterval",
  "clearInterval",
  "requestAnimationFrame",
  "cancelAnimationFrame",
  "ResizeObserver",
  "IntersectionObserver",
  "MutationObserver",
  "KeyboardEvent",
  "MouseEvent",
  "PointerEvent",
  "FocusEvent",
  "Event",
  "HTMLElement",
  "HTMLDivElement",
  "HTMLInputElement",
  "HTMLTextAreaElement",
  "HTMLButtonElement",
  "HTMLFormElement",
  "HTMLOListElement",
  "SVGElement",
  "undefined",
  "NaN",
  "Infinity",
  "parseInt",
  "parseFloat",
  "isNaN",
  "encodeURIComponent",
  "decodeURIComponent",
  "getComputedStyle",
  "matchMedia",
  "devicePixelRatio",
]);

function collectBindingNames(name, output) {
  if (ts.isIdentifier(name)) output.add(name.text);
  else if (ts.isObjectBindingPattern(name) || ts.isArrayBindingPattern(name)) {
    for (const element of name.elements) {
      if (ts.isBindingElement(element)) collectBindingNames(element.name, output);
    }
  }
}

/** 找完整示例中未声明的小写值标识符，防止 demo 内部变量遗漏。类型节点直接跳过。 */
function unresolvedValueIdentifiers(code) {
  const sourceFile = ts.createSourceFile(
    "component-example.tsx",
    code,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const declared = new Set();
  const references = [];

  function visit(node, parent) {
    if (
      ts.isTypeNode(node) ||
      ts.isTypeElement(node) ||
      ts.isHeritageClause(node) ||
      ts.isTypeParameterDeclaration(node)
    ) {
      return;
    }

    if (ts.isImportDeclaration(node)) {
      const clause = node.importClause;
      if (clause?.name) declared.add(clause.name.text);
      if (clause?.namedBindings) {
        if (ts.isNamedImports(clause.namedBindings)) {
          for (const element of clause.namedBindings.elements) declared.add(element.name.text);
        } else if (ts.isNamespaceImport(clause.namedBindings)) {
          declared.add(clause.namedBindings.name.text);
        }
      }
    } else if (ts.isVariableDeclaration(node)) {
      collectBindingNames(node.name, declared);
    } else if (ts.isParameter(node)) {
      collectBindingNames(node.name, declared);
    } else if (
      (ts.isFunctionDeclaration(node) ||
        ts.isFunctionExpression(node) ||
        ts.isMethodDeclaration(node)) &&
      node.name
    ) {
      declared.add(node.name.text);
    } else if (
      ts.isInterfaceDeclaration(node) ||
      ts.isTypeAliasDeclaration(node) ||
      ts.isEnumDeclaration(node)
    ) {
      declared.add(node.name.text);
    } else if (ts.isCatchClause(node) && node.variableDeclaration) {
      collectBindingNames(node.variableDeclaration.name, declared);
    }

    if (ts.isIdentifier(node)) {
      let isReference = true;
      if (parent) {
        if (ts.isPropertyAccessExpression(parent) && parent.name === node) isReference = false;
        else if (ts.isPropertyAssignment(parent) && parent.name === node) isReference = false;
        else if (ts.isJsxAttribute(parent) && parent.name === node) isReference = false;
        else if (ts.isBindingElement(parent) && parent.propertyName === node) isReference = false;
        else if (ts.isQualifiedName(parent) && parent.right === node) isReference = false;
        else if (
          ts.isImportSpecifier(parent) ||
          ts.isImportClause(parent) ||
          ts.isNamespaceImport(parent)
        ) {
          isReference = false;
        }
      }
      if (isReference) references.push({ text: node.text, parent });
    }

    ts.forEachChild(node, (child) => visit(child, node));
  }

  visit(sourceFile, null);

  const onlyJsxTag = (name) =>
    references
      .filter((reference) => reference.text === name)
      .every(
        ({ parent }) =>
          parent &&
          (ts.isJsxOpeningElement(parent) ||
            ts.isJsxSelfClosingElement(parent) ||
            ts.isJsxClosingElement(parent)),
      );
  const missing = [];
  for (const { text } of references) {
    if (declared.has(text) || VALUE_GLOBALS.has(text)) continue;
    if (!/^[A-Za-z_$][\w$]*$/.test(text)) continue;
    if (text[0] === text[0].toLowerCase() && onlyJsxTag(text)) continue;
    if (!missing.includes(text)) missing.push(text);
  }
  return missing;
}

for (const item of components) {
  const examples = generatedComponentExamples.items?.[item.name];
  if (!examples || Object.keys(examples).length === 0) {
    fail(`${item.name}: content/generated/component-examples.json 缺少完整示例。`);
    continue;
  }
  for (const [demo, example] of Object.entries(examples)) {
    const prefix = `${item.name}/${demo}`;
    for (const field of ["filename", "summary", "note", "code"]) {
      if (typeof example[field] !== "string" || example[field].trim() === "") {
        fail(`${prefix}: 完整示例的 ${field} 不能为空。`);
      }
    }
    if (!example.code?.startsWith('"use client";')) {
      fail(`${prefix}: 完整示例必须以 "use client"; 开头。`);
    }
    const entry = item.files.find((file) => file.type === "registry:ui");
    if (!entry) {
      fail(`${item.name}: 缺少安装入口`);
      continue;
    }
    const installBase = `@/${path.posix.dirname(entry.target)}/`;
    if (!example.code?.includes(installBase)) {
      fail(`${prefix}: 完整示例必须从 ${installBase} 导入组件。`);
    }
    if (example.code.split("\n").length < 8) {
      fail(`${prefix}: 完整示例至少需要 8 行，确保包含 import 与默认导出。`);
    }
    if (/className=[^\n]*\bs-[a-z]/.test(example.code)) {
      fail(`${prefix}: 完整示例不能依赖站点专用的 s-* 样式类。`);
    }
    if (/["'`]\/media\//.test(example.code)) {
      fail(`${prefix}: 完整示例不能引用站点相对 /media/ 资源。`);
    }
    const missing = unresolvedValueIdentifiers(example.code);
    if (missing.length > 0) {
      fail(`${prefix}: 完整示例存在未声明变量：${missing.join("、")}。`);
    }
    const sourceFile = ts.createSourceFile(
      example.filename || `${item.name}.tsx`,
      example.code,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const diagnostics = sourceFile.parseDiagnostics ?? [];
    if (diagnostics.length > 0) {
      const detail = diagnostics
        .slice(0, 3)
        .map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, " "))
        .join("；");
      fail(`${prefix}: 完整示例无法解析：${detail}`);
    }
  }
}

// ---------------------------------------------------------------------------
// 英文覆盖层一致性校验。
// Phase 0 起覆盖层允许为空：解析时逐条回退中文，因此空覆盖不算失败。
// 只在「结构对不上」时报错：未知组件、未知 prop、空字符串、可访问性条目数不匹配。
// ---------------------------------------------------------------------------
let propRowsTotal = 0;
let propRowsCovered = 0;
let a11yComponentsCovered = 0;

for (const [key, { docs }] of itemDocs) {
  const rows = Array.isArray(docs.props) ? docs.props : [];
  const names = new Set(rows.map((row) => row.name));
  propRowsTotal += rows.length;

  if (docs.en?.props !== undefined) {
    if (!docs.en.props || typeof docs.en.props !== "object" || Array.isArray(docs.en.props)) {
      fail(`${key}: en.props 必须是以 Props 行为键的对象`);
    } else {
      for (const [propName, text] of Object.entries(docs.en.props)) {
        if (!names.has(propName)) {
          fail(`${key}: en.props.${propName} 在中文 Props 源中不存在`);
        } else if (typeof text !== "string" || text.trim() === "") {
          fail(`${key}: en.props.${propName} 的英文说明为空`);
        } else {
          propRowsCovered += 1;
        }
      }
    }
  }

  if (docs.en?.a11y !== undefined) {
    const zh = Array.isArray(docs.a11y) ? docs.a11y : [];
    const entries = docs.en.a11y;
    if (!Array.isArray(entries) || entries.length !== zh.length) {
      fail(
        `${key}: en.a11y 条目数 ${Array.isArray(entries) ? entries.length : 0} 与中文源 ${zh.length} 不一致（覆盖按整组生效，需补齐或删除）`,
      );
    } else if (entries.some((entry) => typeof entry !== "string" || entry.trim() === "")) {
      fail(`${key}: en.a11y 存在空说明`);
    } else {
      a11yComponentsCovered += 1;
    }
  }
}

if (problems.length > 0) {
  console.error(
    `文档覆盖校验失败：\n${problems.map((problem) => `  - ${problem}`).join("\n")}`,
  );
  process.exit(1);
}

console.log(
  `文档覆盖 OK: ${componentItems.length} 个组件，${blocks.length} 个区块，${libraryItems.length} 个可浏览条目（组件 ${kindCounts.component} / 区块 ${kindCounts.block} / 屏幕 ${kindCounts.screen} / AI ${kindCounts.ai}）。`,
);
console.log(
  `生成数据: Props ${[...generatedPropsCache.values()].filter(Boolean).length} 个条目，示例代码 ${Object.keys(generatedExamples.items ?? {}).length} 个组件。`,
);
console.log(
  `英文覆盖层（缺失回退中文）：Props ${propRowsCovered}/${propRowsTotal} 条，可访问性 ${a11yComponentsCovered}/${libraryItems.length} 个条目。`,
);
