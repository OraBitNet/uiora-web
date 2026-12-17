/**
 * Pro 接入契约
 * ---------------------------------------------------------------------------
 * 契约由 uiora-pro 在发布时提供，随 bundle 入库。文档站、MCP get_component
 * 与 Skill 都读取同一份数据，禁止各自维护一份 callback 或状态说明。
 */

export const PRO_STATUSES = ["stable", "beta", "experimental"] as const;
export type ProStatus = (typeof PRO_STATUSES)[number];

export const CONTRACT_STATE_OWNERS = ["component", "consumer", "shared"] as const;
export type ContractStateOwner = (typeof CONTRACT_STATE_OWNERS)[number];

export interface ProContractCallback {
  name: string;
  signature: string;
  required?: boolean;
  description: string;
}

export interface ProContract {
  schemaVersion: 1;
  callbacks: ProContractCallback[];
  state: {
    owner: ContractStateOwner;
    description: string;
    controlledProps?: string[];
  };
  failure: {
    default: string;
    retry?: string;
    notes?: string;
  };
  data: {
    demoFiles: string[];
    mustReplace: boolean;
    notes?: string;
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function isProStatus(value: unknown): value is ProStatus {
  return (PRO_STATUSES as readonly unknown[]).includes(value);
}

/** 返回人类可读的问题列表；空数组表示契约有效。 */
export function validateProContract(value: unknown): string[] {
  if (!isRecord(value)) return ["接入契约必须是对象"];

  const problems: string[] = [];
  if (value.schemaVersion !== 1) {
    problems.push("schemaVersion 必须是 1");
  }

  if (!Array.isArray(value.callbacks)) {
    problems.push("callbacks 必须是数组");
  } else {
    value.callbacks.forEach((callback, index) => {
      const where = `callbacks[${index}]`;
      if (!isRecord(callback)) {
        problems.push(`${where} 必须是对象`);
        return;
      }
      if (
        !isNonEmptyString(callback.name) ||
        !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback.name)
      ) {
        problems.push(`${where}.name 不是合法标识符`);
      }
      if (!isNonEmptyString(callback.signature)) {
        problems.push(`${where}.signature 不能为空`);
      }
      if (!isNonEmptyString(callback.description)) {
        problems.push(`${where}.description 不能为空`);
      }
      if (callback.required !== undefined && typeof callback.required !== "boolean") {
        problems.push(`${where}.required 必须是布尔值`);
      }
    });
  }

  const state = value.state;
  if (!isRecord(state)) {
    problems.push("state 必须是对象");
  } else {
    if (!(CONTRACT_STATE_OWNERS as readonly unknown[]).includes(state.owner)) {
      problems.push("state.owner 必须是 component / consumer / shared");
    }
    if (!isNonEmptyString(state.description)) {
      problems.push("state.description 不能为空");
    }
    if (
      state.controlledProps !== undefined &&
      (!Array.isArray(state.controlledProps) ||
        state.controlledProps.some((prop) => !isNonEmptyString(prop)))
    ) {
      problems.push("state.controlledProps 必须是非空字符串数组");
    }
  }

  const failure = value.failure;
  if (!isRecord(failure)) {
    problems.push("failure 必须是对象");
  } else {
    if (!isNonEmptyString(failure.default)) {
      problems.push("failure.default 不能为空");
    }
    for (const key of ["retry", "notes"] as const) {
      if (failure[key] !== undefined && typeof failure[key] !== "string") {
        problems.push(`failure.${key} 必须是字符串`);
      }
    }
  }

  const data = value.data;
  if (!isRecord(data)) {
    problems.push("data 必须是对象");
  } else {
    if (
      !Array.isArray(data.demoFiles) ||
      data.demoFiles.some((file) => !isNonEmptyString(file))
    ) {
      problems.push("data.demoFiles 必须是非空字符串数组");
    }
    if (typeof data.mustReplace !== "boolean") {
      problems.push("data.mustReplace 必须是布尔值");
    }
    if (data.notes !== undefined && typeof data.notes !== "string") {
      problems.push("data.notes 必须是字符串");
    }
  }

  return problems;
}

/** MCP get_component 使用的 Markdown；缺失契约时明确要求 agent 不要猜。 */
export function formatProContractMarkdown(contract: ProContract | null): string {
  const lines = ["## Integration contract", ""];
  if (!contract) {
    lines.push(
      "No contract is published for this item. Do not infer callback signatures or state ownership; ask the maintainer before integrating.",
    );
    return lines.join("\n");
  }

  if (contract.callbacks.length === 0) {
    lines.push("- Callbacks: none.");
  } else {
    lines.push("- Callbacks:");
    for (const callback of contract.callbacks) {
      lines.push(
        `  - \`${callback.name}\` — \`${callback.signature}\` (${
          callback.required ? "required" : "optional"
        }) — ${callback.description}`,
      );
    }
  }

  lines.push(`- State owner: ${contract.state.owner} — ${contract.state.description}`);
  if (contract.state.controlledProps?.length) {
    lines.push(
      `- Controlled props: ${contract.state.controlledProps
        .map((prop) => `\`${prop}\``)
        .join(", ")}`,
    );
  }
  lines.push(`- Failure default: ${contract.failure.default}`);
  if (contract.failure.retry) {
    lines.push(`- Retry: ${contract.failure.retry}`);
  }
  if (contract.failure.notes) {
    lines.push(`- Failure notes: ${contract.failure.notes}`);
  }

  if (contract.data.demoFiles.length === 0) {
    lines.push("- Demo data to replace: none.");
  } else {
    lines.push(
      `- Demo data to replace: ${contract.data.demoFiles
        .map((file) => `\`${file}\``)
        .join(", ")}${contract.data.mustReplace ? " (must replace)" : ""}.`,
    );
  }
  if (contract.data.notes) {
    lines.push(`- Demo data notes: ${contract.data.notes}`);
  }

  return lines.join("\n");
}
