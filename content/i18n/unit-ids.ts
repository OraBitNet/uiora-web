/**
 * 内容单元 ID 采用 `<scope>.<topic>`，允许继续追加子主题。
 * scope 使用规范路由或组件名，topic 使用稳定的英文语义词，不使用标题或位置。
 */
export const UNIT_ID_PATTERN =
  /^[a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)+$/;

/**
 * 拆分、合并或废弃后退役的 ID 永久留在这里，防止后续内容误复用旧译文。
 */
export const RETIRED_UNIT_IDS = new Set<string>([]);

export function validateUnitId(value: string): string[] {
  const errors: string[] = [];
  if (!UNIT_ID_PATTERN.test(value)) {
    errors.push(`${value}: 单元 ID 必须使用小写 <scope>.<topic> 格式`);
  }
  if (RETIRED_UNIT_IDS.has(value)) {
    errors.push(`${value}: 退役单元 ID 不得复用`);
  }
  return errors;
}

export function validateUnitRegistry(
  unitIds: readonly string[],
  retiredIds: ReadonlySet<string> = RETIRED_UNIT_IDS,
): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const unitId of unitIds) {
    if (seen.has(unitId)) {
      errors.push(`${unitId}: 单元 ID 发生碰撞`);
    }
    seen.add(unitId);
    if (!UNIT_ID_PATTERN.test(unitId)) {
      errors.push(`${unitId}: 单元 ID 必须使用小写 <scope>.<topic> 格式`);
    }
    if (retiredIds.has(unitId)) {
      errors.push(`${unitId}: 退役单元 ID 不得复用`);
    }
  }
  return errors;
}
