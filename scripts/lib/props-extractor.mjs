/**
 * 组件 Props 提取器（TypeScript Compiler API）
 * ---------------------------------------------------------------------------
 * 从 registry item 的 `.tsx` 源码里找出公开的 Props 类型，提取属性名、类型、
 * 必填性、JSDoc 与解构默认值；同时保留源码里所有 `*Props` 接口的签名，
 * 供文档覆盖校验与发布签名快照使用。
 *
 * 站点不持有组件源码，调用方传入的是 `/r/<name>.json` 中 `files[].content`。
 */
import ts from "typescript";

function textOf(node, sourceFile) {
  return node.getText(sourceFile).replace(/\s+/g, " ").trim();
}

function jsDocFor(node) {
  const parts = [];
  for (const tag of ts.getJSDocCommentsAndTags(node)) {
    if (!tag.comment) continue;
    parts.push(
      typeof tag.comment === "string"
        ? tag.comment
        : tag.comment.map((part) => part.text ?? "").join(""),
    );
  }
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

function memberName(node, sourceFile) {
  if (ts.isIdentifier(node) || ts.isStringLiteral(node) || ts.isNumericLiteral(node)) {
    return node.text;
  }
  return textOf(node, sourceFile);
}

function ownMembers(node, sourceFile) {
  const members = [];
  for (const member of node.members) {
    if (!ts.isPropertySignature(member) || !member.name) continue;
    members.push({
      name: memberName(member.name, sourceFile),
      type: member.type ? textOf(member.type, sourceFile) : "unknown",
      optional: Boolean(member.questionToken),
      description: jsDocFor(member),
    });
  }
  return members;
}

function baseTypeName(text) {
  const trimmed = text.trim();
  const omitted = trimmed.match(/^(?:Omit|Pick)<\s*([A-Za-z_$][\w$]*)/);
  if (omitted) return omitted[1];
  const components = trimmed.match(/^(ComponentPropsWithoutRef|ComponentProps)\b/);
  if (components) return components[1];
  const generic = trimmed.match(/^([A-Za-z_$][\w$]*)/);
  return generic?.[1] ?? trimmed;
}

/**
 * 解析一个类型节点，返回 { members, heritage }。
 * 支持对象字面量、联合、交叉与本地类型引用；外部工具类型记为 heritage。
 */
function resolveTypeNode(node, context, seen = new Set()) {
  if (!node) return { members: [], heritage: [] };

  if (ts.isParenthesizedTypeNode(node)) {
    return resolveTypeNode(node.type, context, seen);
  }

  // extends 子句里是 ExpressionWithTypeArguments，不是 TypeReferenceNode。
  if (ts.isExpressionWithTypeArguments(node)) {
    const name = node.expression.getText(context.sourceFile);
    if (context.declarations.has(name) && !seen.has(name)) {
      return resolveDeclaration(name, context, seen);
    }
    return { members: [], heritage: [textOf(node, context.sourceFile)] };
  }

  if (ts.isTypeLiteralNode(node)) {
    return { members: ownMembers(node, context.sourceFile), heritage: [] };
  }

  if (ts.isUnionTypeNode(node) || ts.isIntersectionTypeNode(node)) {
    const members = [];
    const heritage = [];
    for (const child of node.types) {
      const resolved = resolveTypeNode(child, context, seen);
      members.push(...resolved.members);
      heritage.push(...resolved.heritage);
    }
    return { members, heritage };
  }

  if (ts.isTypeReferenceNode(node)) {
    const name = node.typeName.getText(context.sourceFile);
    if (context.declarations.has(name) && !seen.has(name)) {
      return resolveDeclaration(name, context, seen);
    }
    return { members: [], heritage: [textOf(node, context.sourceFile)] };
  }

  return { members: [], heritage: [textOf(node, context.sourceFile)] };
}

function resolveDeclaration(name, context, seen = new Set()) {
  if (seen.has(name)) return { members: [], heritage: [], typeName: name };
  const nextSeen = new Set(seen).add(name);
  const declaration = context.declarations.get(name);
  if (!declaration) return { members: [], heritage: [], typeName: name };

  if (ts.isInterfaceDeclaration(declaration)) {
    const members = ownMembers(declaration, context.sourceFile);
    const heritage = [];
    for (const clause of declaration.heritageClauses ?? []) {
      for (const type of clause.types) {
        const resolved = resolveTypeNode(type, context, nextSeen);
        members.push(...resolved.members);
        heritage.push(...resolved.heritage);
      }
    }
    return { members, heritage, typeName: name };
  }

  if (ts.isTypeAliasDeclaration(declaration)) {
    const resolved = resolveTypeNode(declaration.type, context, nextSeen);
    return { ...resolved, typeName: name };
  }

  // collectInlineProps 产生的轻量条目（内联对象类型 / forwardRef 类型参数）。
  if (Array.isArray(declaration.members)) {
    return {
      members: declaration.members,
      heritage: declaration.heritage ?? [],
      typeName: name,
    };
  }

  return { members: [], heritage: [], typeName: name };
}

function collectDefaults(sourceFile) {
  const defaults = new Map();
  const visit = (node) => {
    const collectFromParameters = (parameters) => {
      const first = parameters?.[0];
      if (!first || !ts.isObjectBindingPattern(first.name)) return;
      for (const element of first.name.elements) {
        if (!ts.isBindingElement(element) || !ts.isIdentifier(element.name)) continue;
        if (element.initializer) {
          defaults.set(element.name.text, textOf(element.initializer, sourceFile));
        }
      }
    };

    if (ts.isFunctionDeclaration(node)) collectFromParameters(node.parameters);
    if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) {
      collectFromParameters(node.parameters);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);

  // 组件把 props 先收进一个参数、再在函数体里解构的写法。
  const visitDestructuring = (node) => {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isObjectBindingPattern(node.name) &&
      node.initializer &&
      ts.isIdentifier(node.initializer) &&
      node.initializer.text === "props"
    ) {
      for (const element of node.name.elements) {
        if (!ts.isBindingElement(element) || !ts.isIdentifier(element.name)) continue;
        if (element.initializer) {
          defaults.set(element.name.text, textOf(element.initializer, sourceFile));
        }
      }
    }
    ts.forEachChild(node, visitDestructuring);
  };
  visitDestructuring(sourceFile);
  return defaults;
}

function collectInlineProps(sourceFile) {
  const results = [];
  const visit = (node) => {
    if (ts.isFunctionDeclaration(node)) {
      const exported = node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
      const first = node.parameters?.[0];
      if (exported && first?.type && ts.isTypeLiteralNode(first.type)) {
        results.push({ typeName: `${node.name?.text ?? "Component"}Props`, members: ownMembers(first.type, sourceFile), heritage: [] });
      }
    }
    if (ts.isVariableDeclaration(node) && node.initializer) {
      const statement = node.parent?.parent;
      const exported = ts.isVariableStatement(statement) && statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
      if (exported && ts.isCallExpression(node.initializer)) {
        const typeArgs = node.initializer.typeArguments ?? [];
        const propsType = typeArgs[1];
        if (propsType && ts.isTypeLiteralNode(propsType)) {
          results.push({ typeName: `${node.name.getText(sourceFile)}Props`, members: ownMembers(propsType, sourceFile), heritage: [] });
        } else if (propsType) {
          // forwardRef<Ref, ComponentPropsWithoutRef<typeof Primitive.Content>>
          results.push({
            typeName: `${node.name.getText(sourceFile)}Props`,
            members: [],
            heritage: [textOf(propsType, sourceFile)],
          });
        }
        const firstArg = node.initializer.arguments?.[0];
        if (firstArg && (ts.isArrowFunction(firstArg) || ts.isFunctionExpression(firstArg))) {
          const first = firstArg.parameters?.[0];
          if (first?.type && ts.isTypeLiteralNode(first.type)) {
            results.push({ typeName: `${node.name.getText(sourceFile)}Props`, members: ownMembers(first.type, sourceFile), heritage: [] });
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return results;
}

function pascalCase(name) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

/**
 * 提取一个 registry item 的文档数据。
 *
 * @param {string} source 组件源码
 * @param {string} fileName 源码在 registry 里的路径（用于诊断）
 * @param {string} itemName registry item 名（kebab-case）
 */
export function extractDocs(source, fileName, itemName) {
  const sourceFile = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const declarations = new Map();
  for (const statement of sourceFile.statements) {
    if (ts.isInterfaceDeclaration(statement)) declarations.set(statement.name.text, statement);
    if (ts.isTypeAliasDeclaration(statement)) declarations.set(statement.name.text, statement);
  }

  const context = { sourceFile, declarations };
  const inline = collectInlineProps(sourceFile);
  for (const entry of inline) {
    if (!declarations.has(entry.typeName)) {
      declarations.set(entry.typeName, entry);
    }
  }

  // 展示层把同一文件内的简单别名展开（如 ButtonVariant → 字面量联合），
  // 复杂对象别名保持引用，避免 Props 表被展开成难以阅读的长类型。
  const aliasText = new Map();
  for (const [name, declaration] of declarations) {
    if (ts.isTypeAliasDeclaration(declaration)) {
      aliasText.set(name, textOf(declaration.type, sourceFile));
    }
  }
  const expandType = (type, depth = 0) => {
    if (depth > 3) return type;
    const trimmed = type.trim();
    const expanded = aliasText.get(trimmed);
    if (!expanded || /[{}]/.test(expanded) || expanded.length > 160) return type;
    return expandType(expanded, depth + 1);
  };
  const expandMembers = (members) =>
    members.map((member) => ({ ...member, type: expandType(member.type) }));

  const interfaces = {};
  for (const [name, declaration] of declarations) {
    if (!/Props$/.test(name)) continue;
    if (ts.isInterfaceDeclaration(declaration)) {
      const resolved = resolveDeclaration(name, context);
      interfaces[name] = {
        members: expandMembers(resolved.members),
        heritage: resolved.heritage,
      };
    } else if (ts.isTypeAliasDeclaration(declaration)) {
      const resolved = resolveTypeNode(declaration.type, context);
      interfaces[name] = { members: expandMembers(resolved.members), heritage: resolved.heritage };
    } else if (declaration.members) {
      interfaces[name] = { members: expandMembers(declaration.members), heritage: declaration.heritage ?? [] };
    }
  }

  const preferredName =
    declarations.has(`${pascalCase(itemName)}Props`)
      ? `${pascalCase(itemName)}Props`
      : declarations.has("Props")
        ? "Props"
        : null;

  let primary;
  if (preferredName) {
    primary = resolveDeclaration(preferredName, context);
  } else {
    // 没有统一 Props 名称时，合并文件里所有导出的 Props 声明。
    const members = [];
    const heritage = [];
    for (const entry of inline) {
      members.push(...entry.members);
      heritage.push(...entry.heritage);
    }
    for (const [name] of declarations) {
      if (!/Props$/.test(name)) continue;
      const resolved = resolveDeclaration(name, context);
      members.push(...resolved.members);
      heritage.push(...resolved.heritage);
    }
    primary = { members, heritage, typeName: inline[0]?.typeName ?? null };
  }

  const defaults = collectDefaults(sourceFile);
  const props = [];
  const seen = new Set();
  for (const member of expandMembers(primary.members)) {
    if (seen.has(member.name)) continue;
    seen.add(member.name);
    props.push({
      name: member.name,
      type: member.type,
      required: !member.optional,
      ...(defaults.has(member.name) ? { defaultValue: defaults.get(member.name) } : {}),
      description: member.description ?? "",
    });
  }

  const heritage = [...new Set(primary.heritage)];
  if (heritage.length > 0 && !seen.has("...props")) {
    props.push({
      name: "...props",
      type: baseTypeName(heritage[0]),
      required: false,
      description: "",
    });
  }

  return {
    name: itemName,
    typeName: primary.typeName,
    props,
    interfaces,
  };
}
