"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/uiora/button/button";
import { Input } from "@/components/uiora/input/input";
import { Switch } from "@/components/uiora/switch/switch";
import {
  DEFAULT_PRESET,
  PRESET_ACCENT_OPTIONS,
  PRESET_DENSITY_OPTIONS,
  PRESET_MOTION_OPTIONS,
  PRESET_RADIUS_OPTIONS,
  PRESET_THEME_OPTIONS,
  encodePreset,
  presetCssVariables,
  presetInstallCommand,
  presetRootSnippet,
  type Preset,
  type PresetOption,
} from "@/lib/preset";
import type { CSSProperties } from "react";
import { InstallCommand } from "./code-block";

function OptionGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly PresetOption<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  const current = options.find((option) => option.value === value);

  return (
    <fieldset className="s-preset-group">
      <legend className="s-preset-legend">{legend}</legend>
      <div className="s-preset-options">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className="s-preset-option"
            aria-pressed={option.value === value}
            aria-label={`${option.label}：${option.description}`}
            onClick={() => onChange(option.value)}
          >
            {option.swatch ? (
              <span
                className="s-preset-swatch"
                style={{ backgroundColor: option.swatch }}
                aria-hidden="true"
              />
            ) : null}
            {option.label}
          </button>
        ))}
      </div>
      {current ? <p className="s-preset-hint">{current.description}</p> : null}
    </fieldset>
  );
}

function CopyButton({
  label,
  copied,
  onCopy,
}: {
  label: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <button
      type="button"
      className="s-preset-copy"
      aria-label={copied ? "已复制" : `复制${label}`}
      onClick={onCopy}
    >
      {copied ? (
        <Check aria-hidden="true" size={13} strokeWidth={2} />
      ) : (
        <Copy aria-hidden="true" size={13} strokeWidth={1.75} />
      )}
      <span>{copied ? "已复制" : "复制"}</span>
    </button>
  );
}

function PresetPreview({ preset, theme }: { preset: Preset; theme: "light" | "dark" }) {
  const [name, setName] = React.useState(theme === "dark" ? "夜航" : "林一");
  const [notify, setNotify] = React.useState(true);

  return (
    <div
      className={theme === "dark" ? "s-preset-preview dark" : "s-preset-preview"}
      data-preview-theme={theme}
      style={presetCssVariables(preset, theme) as CSSProperties}
    >
      <div className="s-preset-preview-head">
        <span className="s-preset-preview-title">设置预览</span>
        <span className="s-preset-preview-badge">{theme === "dark" ? "深色" : "浅色"}</span>
      </div>
      <Input
        label="显示名称"
        description="会显示在公开主页"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <Switch label="邮件通知" checked={notify} onCheckedChange={setNotify} />
      <div className="s-preset-preview-actions">
        <Button size="sm">保存</Button>
        <Button size="sm" variant="secondary">
          取消
        </Button>
      </div>
    </div>
  );
}

export function PresetBuilder() {
  const [preset, setPreset] = React.useState<Preset>(DEFAULT_PRESET);
  const [copied, setCopied] = React.useState<"code" | "snippet" | null>(null);
  const code = encodePreset(preset);
  const command = presetInstallCommand(code);
  const snippet = presetRootSnippet(preset);

  function update<Key extends keyof Preset>(key: Key, value: Preset[Key]) {
    setPreset((current) => ({ ...current, [key]: value }));
  }

  async function copy(key: "code" | "snippet", text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied((current) => (current === key ? null : current)), 1600);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className="s-preset-builder">
      <div className="s-preset-controls">
        <OptionGroup
          legend="默认主题"
          options={PRESET_THEME_OPTIONS}
          value={preset.theme}
          onChange={(value) => update("theme", value)}
        />
        <OptionGroup
          legend="强调色"
          options={PRESET_ACCENT_OPTIONS}
          value={preset.accent}
          onChange={(value) => update("accent", value)}
        />
        <OptionGroup
          legend="间距"
          options={PRESET_DENSITY_OPTIONS}
          value={preset.density}
          onChange={(value) => update("density", value)}
        />
        <OptionGroup
          legend="圆角"
          options={PRESET_RADIUS_OPTIONS}
          value={preset.radius}
          onChange={(value) => update("radius", value)}
        />
        <OptionGroup
          legend="过渡节奏"
          options={PRESET_MOTION_OPTIONS}
          value={preset.motion}
          onChange={(value) => update("motion", value)}
        />
      </div>

      <div className="s-preset-output">
        <div className="s-preset-output-row">
          <span className="s-preset-output-label">短码</span>
          <code className="s-preset-code">{code}</code>
          <CopyButton label="短码" copied={copied === "code"} onCopy={() => copy("code", code)} />
        </div>
        <div className="s-preset-output-row">
          <span className="s-preset-output-label">根节点</span>
          <code className="s-preset-code">{snippet}</code>
          <CopyButton
            label="根节点 snippet"
            copied={copied === "snippet"}
            onCopy={() => copy("snippet", snippet)}
          />
        </div>
        <div className="s-preset-output-command">
          <span className="s-preset-output-label">一条命令应用</span>
          <InstallCommand command={command} />
        </div>
      </div>

      <fieldset className="s-preset-previews" aria-label="Preset 预览">
        <PresetPreview preset={preset} theme="light" />
        <PresetPreview preset={preset} theme="dark" />
      </fieldset>
    </div>
  );
}
