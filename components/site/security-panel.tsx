"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/uiora/button/button";
import { CopyButton } from "@/components/uiora/copy-button/copy-button";
import { Input } from "@/components/uiora/input/input";
import { authClient } from "@/lib/auth/client";

interface SecurityPanelProps {
  enabled: boolean;
  required: boolean;
  /** 完成绑定后的站内回跳目标，例如员工从 /admin 被引导过来时的 /admin。 */
  next?: string | null;
}

interface Enrollment {
  totpURI: string;
  backupCodes: string[];
}

function secretFrom(uri: string) {
  const match = /[?&]secret=([^&]+)/.exec(uri);
  return match?.[1] ?? "";
}

export function SecurityPanel({ enabled, required, next }: SecurityPanelProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(enabled);

  async function enable(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const result = await authClient.twoFactor.enable({ password, method: "totp" });
    setPending(false);
    if (result.error) {
      setError(result.error.message ?? "开启失败，请检查密码后重试。");
      return;
    }
    if (result.data?.method !== "totp") {
      setError("未返回 TOTP 配置，请稍后重试。");
      return;
    }
    setEnrollment({
      totpURI: result.data.totpURI,
      backupCodes: result.data.backupCodes,
    });
  }

  async function verify(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const result = await authClient.twoFactor.verifyTotp({ code });
    setPending(false);
    if (result.error) {
      setError(result.error.message ?? "验证码不正确，请重试。");
      return;
    }
    setDone(true);
    setEnrollment(null);
    setCode("");
    if (next) {
      router.replace(next);
    }
    router.refresh();
  }

  if (done) {
    return (
      <section className="s-section">
        <h2 className="s-h3">两步验证</h2>
        <p className="s-body">已开启。登录管理端时需要输入认证器应用中的 6 位验证码。</p>
        <p className="s-small">
          更换认证器时请先在账户安全页重新绑定；员工账户未绑定 TOTP 将无法进入管理端。
        </p>
      </section>
    );
  }

  if (enrollment) {
    const secret = secretFrom(enrollment.totpURI);
    return (
      <section className="s-section">
        <h2 className="s-h3">绑定认证器</h2>
        <p className="s-body">
          用支持 TOTP 的认证器应用打开下面的链接，或手动输入密钥。完成后输入应用显示的 6 位验证码。
        </p>
        <div className="s-stack">
          <p className="s-small">
            用认证器应用打开{" "}
            <a className="s-mono" href={enrollment.totpURI}>
              此链接
            </a>
            ，或手动输入下面的密钥。
          </p>
          <p className="s-small">
            密钥：<span className="s-mono">{secret}</span>{" "}
            <CopyButton value={secret} label="复制密钥" variant="plain" />
          </p>
          <div>
            <p className="s-small">
              备用码（请妥善保存）：{" "}
              <CopyButton
                value={enrollment.backupCodes.join("\n")}
                label="复制备用码"
                variant="plain"
              />
            </p>
            <div className="s-code">
              <pre>{enrollment.backupCodes.join("\n")}</pre>
            </div>
          </div>
          <form className="s-stack" onSubmit={verify}>
            <Input
              label="验证码"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
              autoComplete="one-time-code"
            />
            {error ? <p className="s-small">{error}</p> : null}
            <Button type="submit" loading={pending} disabled={code.length !== 6}>
              完成绑定
            </Button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="s-section">
      <h2 className="s-h3">两步验证</h2>
      {required ? (
        <p className="s-body">
          管理端要求先绑定 TOTP。输入当前账户密码后开始绑定认证器。
          {next ? "完成绑定后会返回管理端。" : ""}
        </p>
      ) : (
        <p className="s-body">
          开启后登录时需要输入认证器应用中的 6 位验证码，可以为账户增加一层保护。
        </p>
      )}
      <form className="s-stack" onSubmit={enable}>
        <Input
          label="账户密码"
          type="password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />
        {error ? <p className="s-small">{error}</p> : null}
        <Button type="submit" loading={pending}>
          开启两步验证
        </Button>
      </form>
    </section>
  );
}
