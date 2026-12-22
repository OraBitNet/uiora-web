import type { RegistryContract } from "@/lib/contract";

const STATE_OWNER_LABEL: Record<RegistryContract["state"]["owner"], string> = {
  component: "组件内部管理",
  consumer: "调用方管理",
  shared: "双方共享",
};

export function ContractDetails({ contract }: { contract: RegistryContract }) {
  return (
    <details className="s-download-contract">
      <summary className="s-small">
        接入契约：{contract.callbacks.length} 个回调 ·{" "}
        {STATE_OWNER_LABEL[contract.state.owner]} · {contract.data.demoFiles.length} 个演示文件
        {contract.data.mustReplace ? "需替换" : ""}
      </summary>
      <div className="s-download-contract-body">
        <p className="s-small">
          <strong>回调：</strong>
          {contract.callbacks.length === 0
            ? "无。"
            : contract.callbacks
                .map(
                  (callback) =>
                    `${callback.signature}${callback.required ? "（必填）" : ""} — ${callback.description}`,
                )
                .join("、")}
        </p>
        <p className="s-small">
          <strong>状态归属：</strong>
          {STATE_OWNER_LABEL[contract.state.owner]} — {contract.state.description}
        </p>
        {contract.state.controlledProps?.length ? (
          <p className="s-small">
            <strong>受控 props：</strong>
            <code>{contract.state.controlledProps.join(", ")}</code>
          </p>
        ) : null}
        <p className="s-small">
          <strong>失败默认行为：</strong>
          {contract.failure.default}
        </p>
        {contract.failure.retry ? (
          <p className="s-small">
            <strong>重试：</strong>
            {contract.failure.retry}
          </p>
        ) : null}
        {contract.failure.notes ? (
          <p className="s-small">
            <strong>失败说明：</strong>
            {contract.failure.notes}
          </p>
        ) : null}
        <p className="s-small">
          <strong>演示数据：</strong>
          {contract.data.demoFiles.length === 0
            ? "无需替换。"
            : `${contract.data.demoFiles.join("、")}${contract.data.mustReplace ? "（必须替换）" : ""}`}
        </p>
        {contract.data.notes ? (
          <p className="s-small">
            <strong>数据说明：</strong>
            {contract.data.notes}
          </p>
        ) : null}
      </div>
    </details>
  );
}
