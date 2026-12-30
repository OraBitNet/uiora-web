import ts from "typescript";

const PREVIEW_ASSET_BASE = "https://ui.orabit.net";

function kebabCase(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

/**
 * 预览 demo 的 className 里混有站点专用的 s-* 布局类，这些类不会随组件安装。
 * 复制到用户项目前统一剔除，避免代码看起来能用、实际却没有样式定义。
 */
function stripPreviewClasses(text) {
  return text
    .replace(/className=(?:"([^"]*)"|'([^']*)')/g, (_match, doubleQuoted, singleQuoted) => {
      const value = doubleQuoted ?? singleQuoted ?? "";
      const kept = value
        .split(/\s+/)
        .filter((token) => token && !/^s-[A-Za-z0-9_-]+$/.test(token))
        .join(" ");
      return kept ? `className="${kept}"` : "";
    })
    .replace(/className=\{([^}]*)\}/g, (match, expression) => {
      const stripped = expression.replace(/\bs-[A-Za-z0-9_-]+\b/g, "");
      const values = [...stripped.matchAll(/["'`]([^"'`]*)["'`]/g)]
        .map(([, value]) => value.trim())
        .filter(Boolean);
      if (values.length === 0) {
        const rest = stripped
          .replace(/[A-Za-z0-9_$]+/g, "")
          .replace(/[?:.<>\s]/g, "");
        if (rest === "") return "";
      }
      return stripped === expression ? match : `className={${stripped}}`;
    });
}

function cleanTagSpacing(text) {
  return text
    .replace(/<([A-Za-z][A-Za-z0-9.-]*)\s+>/g, "<$1>")
    .replace(/<\/\s*([A-Za-z][A-Za-z0-9.-]*)\s+>/g, "</$1>")
    .replace(/[ \t]+\n/g, "\n");
}

function transformDemoText(text) {
  return cleanTagSpacing(
    stripPreviewClasses(
      text
        .replace(/\.\.\/\.\.\/registry\/uiora\//g, "@/components/uiora/")
        .replace(
          /(["'`])(\/preview\/media\/|\/media\/)/g,
          (_match, quote, assetPath) => `${quote}${PREVIEW_ASSET_BASE}${assetPath}`,
        ),
    ),
  );
}

function isExportedFunction(statement) {
  return (
    ts.isFunctionDeclaration(statement) &&
    Boolean(statement.name) &&
    Boolean(statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword))
  );
}

/**
 * 把 preview demo 的完整源码转换为用户可复制的独立文件：
 * - 保留 imports、常量、类型、辅助函数与演示状态；
 * - 将 registry 相对路径改写为 shadcn 安装后的 @/components/uiora 路径；
 * - 剔除站点专用 s-* 样式类，替换站点媒体路径；
 * - 每个导出的 demo 生成一个带默认导出的完整 TSX 文件。
 */
export async function buildComponentExamples(source, fileName, item, readStyles) {
  const sourceFile = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const imports = [];
  const declarations = [];
  const demos = [];
  const styles = [];
  const extras = new Set();

  for (const statement of sourceFile.statements) {
    if (ts.isImportDeclaration(statement)) {
      const specifier = statement.moduleSpecifier.text;
      if (/^\.\/[a-z0-9-]+\.demo\.css$/.test(specifier)) {
        styles.push((await readStyles(specifier)).trim());
        continue;
      }
      const dependency = specifier.match(/^\.\.\/\.\.\/registry\/uiora\/([^/]+)\//)?.[1];
      if (dependency && dependency !== item.name) extras.add(dependency);
      imports.push(transformDemoText(statement.getText(sourceFile)));
    } else if (isExportedFunction(statement)) {
      demos.push(statement);
    } else {
      declarations.push(transformDemoText(statement.getText(sourceFile)));
    }
  }

  const title = item.title ?? item.name;
  const hasMedia = source.includes("/media/");
  const examples = {};

  for (const [index, demo] of demos.entries()) {
    const demoName = demo.name.text;
    const body = transformDemoText(demo.body.getText(sourceFile));
    const component = `${pascalCase(item.name)}Example`;
    const code = [
      '"use client";',
      "",
      ...imports,
      "",
      ...declarations.flatMap((declaration) => [declaration, ""]),
      ...(styles.length ? [
        `function ${demoName}() ${body}`,
        "",
        `export default function ${component}() {`,
        "  return (",
        "    <>",
        `      <${demoName} />`,
        "      <style>{`",
        styles.join("\n\n").replace(/\\|`|\$\{/g, "\\$&"),
        "`}</style>",
        "    </>",
        "  );",
        "}",
      ] : [`export default function ${component}() ${body}`]),
      "",
    ]
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trimEnd();

    examples[demoName] = {
      filename: `components/examples/${item.name}/${kebabCase(demoName)}.tsx`,
      summary:
        index === 0 ? `${title} 完整代码` : `${title} 完整代码：${demoName}`,
      note: [
        "完整可运行代码，包含演示数据与交互状态；导入路径按 shadcn 默认安装位置生成。",
        styles.length && extras.size
          ? `本示例还需安装 ${Array.from(extras, (name) => `@uiora/${name}`).join("、")}。`
          : "",
        hasMedia ? "演示图片来自 uiora 文档站，生产环境请替换为你自己的图片地址。" : "",
      ]
        .filter(Boolean)
        .join(""),
      code,
    };
  }

  return examples;
}

function pascalCase(value) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}
