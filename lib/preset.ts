/**
 * uiora preset 短码
 * ---------------------------------------------------------------------------
 * 短码只描述一组固定选项，不携带任意 CSS。编码是固定位域 + 校验码：
 * u1-<base62 payload>-<checksum>。服务端与客户端共用同一份解码逻辑，
 * 非法短码、未知选项和校验码不匹配都会返回 null。
 */

export type PresetTheme = "system" | "light" | "dark";
export type PresetAccent =
  | "neutral"
  | "violet"
  | "blue"
  | "green"
  | "amber"
  | "orange"
  | "coral"
  | "rose";
export type PresetDensity = "compact" | "comfortable" | "roomy";
export type PresetRadius = "sharp" | "soft" | "round";
export type PresetMotion = "full" | "calm" | "none";

export interface Preset {
  theme: PresetTheme;
  accent: PresetAccent;
  density: PresetDensity;
  radius: PresetRadius;
  motion: PresetMotion;
}

export interface PresetOption<T extends string> {
  value: T;
  label: string;
  description: string;
  swatch?: string;
}

export const PRESET_STORAGE_KEY = "uiora-preset";

export const PRESET_THEME_OPTIONS: readonly PresetOption<PresetTheme>[] = [
  { value: "system", label: "跟随系统", description: "不写 data-theme，由站点的主题脚本决定" },
  { value: "light", label: "浅色", description: "根节点写 data-theme=\"light\"" },
  { value: "dark", label: "深色", description: "根节点写 data-theme=\"dark\"" },
];

export const PRESET_ACCENT_OPTIONS: readonly PresetOption<PresetAccent>[] = [
  { value: "neutral", label: "中性", description: "黑色强调", swatch: "oklch(33% 0 0)" },
  { value: "violet", label: "紫", description: "紫罗兰", swatch: "#7747ff" },
  { value: "blue", label: "蓝", description: "蓝色", swatch: "#0562ef" },
  { value: "green", label: "绿", description: "绿色", swatch: "#0db879" },
  { value: "amber", label: "琥珀", description: "琥珀", swatch: "#f3ad20" },
  { value: "orange", label: "橙", description: "橙色", swatch: "#f48120" },
  { value: "coral", label: "珊瑚", description: "珊瑚", swatch: "#f15f55" },
  { value: "rose", label: "玫瑰", description: "玫瑰", swatch: "#ed4e9d" },
];

export const PRESET_DENSITY_OPTIONS: readonly PresetOption<PresetDensity>[] = [
  { value: "compact", label: "紧凑", description: "3px 节奏，适合高密度后台" },
  { value: "comfortable", label: "舒适", description: "默认 4px 节奏" },
  { value: "roomy", label: "宽松", description: "5px 节奏，适合展示型界面" },
];

export const PRESET_RADIUS_OPTIONS: readonly PresetOption<PresetRadius>[] = [
  { value: "sharp", label: "直角", description: "2–8px 圆角" },
  { value: "soft", label: "柔和", description: "默认 8–24px 圆角" },
  { value: "round", label: "圆润", description: "12–28px 圆角" },
];

export const PRESET_MOTION_OPTIONS: readonly PresetOption<PresetMotion>[] = [
  { value: "full", label: "完整", description: "默认动效节奏" },
  { value: "calm", label: "克制", description: "缩短 CSS 过渡与动画" },
  { value: "none", label: "无", description: "CSS 过渡与动画归零" },
];

export const DEFAULT_PRESET: Preset = {
  theme: "system",
  accent: "neutral",
  density: "comfortable",
  radius: "soft",
  motion: "full",
};

const PREFIX = "u1";
const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const BASE62_INDEX = new Map([...BASE62].map((character, index) => [character, index]));
const CHECKSUM_MOD = 62 * 62;

const THEME_VALUES = PRESET_THEME_OPTIONS.map((option) => option.value);
const ACCENT_VALUES = PRESET_ACCENT_OPTIONS.map((option) => option.value);
const DENSITY_VALUES = PRESET_DENSITY_OPTIONS.map((option) => option.value);
const RADIUS_VALUES = PRESET_RADIUS_OPTIONS.map((option) => option.value);
const MOTION_VALUES = PRESET_MOTION_OPTIONS.map((option) => option.value);
const MAX_PRESET_VALUE =
  (THEME_VALUES.length - 1) |
  ((ACCENT_VALUES.length - 1) << 2) |
  ((DENSITY_VALUES.length - 1) << 5) |
  ((RADIUS_VALUES.length - 1) << 7) |
  ((MOTION_VALUES.length - 1) << 9);

type CssVariables = Record<`--${string}`, string>;

const ACCENT_TOKENS: Record<PresetAccent, { light: CssVariables; dark: CssVariables }> = {
  neutral: {
    light: {
      "--accent": "oklch(33% 0 0)",
      "--accent-strong": "oklch(24% 0 0)",
      "--accent-subtle": "oklch(33% 0 0 / 0.1)",
      "--accent-foreground": "var(--background)",
      "--control-on": "oklch(23% 0 0)",
      "--control-thumb-on": "oklch(100% 0 0)",
      "--control-glyph": "oklch(100% 0 0)",
    },
    dark: {
      "--accent": "oklch(80% 0 0)",
      "--accent-strong": "oklch(91% 0 0)",
      "--accent-subtle": "oklch(80% 0 0 / 0.13)",
      "--accent-foreground": "var(--background)",
      "--control-on": "oklch(93% 0 0)",
      "--control-thumb-on": "oklch(19% 0 0)",
      "--control-glyph": "oklch(19% 0 0)",
      "--control-fill": "oklch(62% 0 0)",
    },
  },
  violet: {
    light: {
      "--accent": "#7747ff",
      "--accent-strong": "#5528ce",
      "--accent-subtle": "rgb(119 71 255 / 0.13)",
      "--accent-foreground": "var(--background)",
      "--control-on": "#7747ff",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
    },
    dark: {
      "--accent": "#a78bff",
      "--accent-strong": "#c7b7ff",
      "--accent-subtle": "rgb(119 71 255 / 0.22)",
      "--accent-foreground": "var(--background)",
      "--control-on": "#8a66ff",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
      "--control-fill": "#8a66ff",
    },
  },
  blue: {
    light: {
      "--accent": "#0562ef",
      "--accent-strong": "#074db7",
      "--accent-subtle": "rgb(5 98 239 / 0.12)",
      "--accent-foreground": "var(--background)",
      "--control-on": "#0562ef",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
    },
    dark: {
      "--accent": "#6ba3ff",
      "--accent-strong": "#a4c7ff",
      "--accent-subtle": "rgb(5 98 239 / 0.22)",
      "--accent-foreground": "var(--background)",
      "--control-on": "#3b82f6",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
      "--control-fill": "#3b82f6",
    },
  },
  green: {
    light: {
      "--accent": "#0db879",
      "--accent-strong": "#087c54",
      "--accent-subtle": "rgb(13 184 121 / 0.13)",
      "--accent-foreground": "#102016",
      "--control-on": "#10a870",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
    },
    dark: {
      "--accent": "#53dca6",
      "--accent-strong": "#93efd0",
      "--accent-subtle": "rgb(13 184 121 / 0.2)",
      "--accent-foreground": "var(--background)",
      "--control-on": "#1fae78",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
      "--control-fill": "#1fae78",
    },
  },
  amber: {
    light: {
      "--accent": "#f3ad20",
      "--accent-strong": "#9c6300",
      "--accent-subtle": "rgb(243 173 32 / 0.16)",
      "--accent-foreground": "#20190d",
      "--control-on": "#eda11a",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#2a1c03",
    },
    dark: {
      "--accent": "#ffcb62",
      "--accent-strong": "#ffe0a1",
      "--accent-subtle": "rgb(243 173 32 / 0.2)",
      "--accent-foreground": "var(--background)",
      "--control-on": "#e8a52a",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#241803",
      "--control-fill": "#e8a52a",
    },
  },
  orange: {
    light: {
      "--accent": "#f48120",
      "--accent-strong": "#aa4700",
      "--accent-subtle": "rgb(244 129 32 / 0.13)",
      "--accent-foreground": "#17130f",
      "--control-on": "#f07818",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
    },
    dark: {
      "--accent": "#ffad5e",
      "--accent-strong": "#ffd0a0",
      "--accent-subtle": "rgb(244 129 32 / 0.2)",
      "--accent-foreground": "#17130f",
      "--control-on": "#ef873a",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
      "--control-fill": "#ef873a",
    },
  },
  coral: {
    light: {
      "--accent": "#f15f55",
      "--accent-strong": "#b92c27",
      "--accent-subtle": "rgb(241 95 85 / 0.14)",
      "--accent-foreground": "#21110f",
      "--control-on": "#ec564b",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
    },
    dark: {
      "--accent": "#ff9386",
      "--accent-strong": "#ffc1ba",
      "--accent-subtle": "rgb(241 95 85 / 0.2)",
      "--accent-foreground": "var(--background)",
      "--control-on": "#ec6a60",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
      "--control-fill": "#ec6a60",
    },
  },
  rose: {
    light: {
      "--accent": "#ed4e9d",
      "--accent-strong": "#ae2570",
      "--accent-subtle": "rgb(237 78 157 / 0.14)",
      "--accent-foreground": "#250f1b",
      "--control-on": "#e64494",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
    },
    dark: {
      "--accent": "#ff8bc5",
      "--accent-strong": "#ffc0df",
      "--accent-subtle": "rgb(237 78 157 / 0.2)",
      "--accent-foreground": "var(--background)",
      "--control-on": "#e457a0",
      "--control-thumb-on": "#fff",
      "--control-glyph": "#fff",
      "--control-fill": "#e457a0",
    },
  },
};

const DENSITY_TOKENS: Record<PresetDensity, CssVariables> = {
  compact: {
    "--space-1": "0.1875rem",
    "--space-2": "0.375rem",
    "--space-3": "0.5625rem",
    "--space-4": "0.75rem",
    "--space-5": "0.8125rem",
    "--space-6": "0.9375rem",
    "--space-8": "1.125rem",
    "--space-10": "1.5rem",
    "--space-12": "1.875rem",
    "--space-16": "2.25rem",
    "--space-20": "2.625rem",
    "--space-24": "3rem",
    "--control-height-sm": "1.75rem",
    "--control-height-md": "2.25rem",
    "--control-height-lg": "2.5rem",
  },
  comfortable: {
    "--space-1": "0.25rem",
    "--space-2": "0.5rem",
    "--space-3": "0.75rem",
    "--space-4": "1rem",
    "--space-5": "1.125rem",
    "--space-6": "1.25rem",
    "--space-8": "1.5rem",
    "--space-10": "2rem",
    "--space-12": "2.5rem",
    "--space-16": "3rem",
    "--space-20": "3.5rem",
    "--space-24": "4rem",
    "--control-height-sm": "2rem",
    "--control-height-md": "2.5rem",
    "--control-height-lg": "2.75rem",
  },
  roomy: {
    "--space-1": "0.3125rem",
    "--space-2": "0.625rem",
    "--space-3": "0.9375rem",
    "--space-4": "1.25rem",
    "--space-5": "1.375rem",
    "--space-6": "1.5625rem",
    "--space-8": "1.875rem",
    "--space-10": "2.5rem",
    "--space-12": "3.125rem",
    "--space-16": "3.75rem",
    "--space-20": "4.375rem",
    "--space-24": "5rem",
    "--control-height-sm": "2.25rem",
    "--control-height-md": "2.75rem",
    "--control-height-lg": "3rem",
  },
};

const RADIUS_TOKENS: Record<PresetRadius, CssVariables> = {
  sharp: {
    "--radius-sm": "2px",
    "--radius-control": "4px",
    "--radius-panel": "6px",
    "--radius-surface": "8px",
    "--radius-pill": "9999px",
  },
  soft: {
    "--radius-sm": "8px",
    "--radius-control": "0.875rem",
    "--radius-panel": "1.25rem",
    "--radius-surface": "1.5rem",
    "--radius-pill": "9999px",
  },
  round: {
    "--radius-sm": "12px",
    "--radius-control": "16px",
    "--radius-panel": "22px",
    "--radius-surface": "28px",
    "--radius-pill": "9999px",
  },
};

const MOTION_TOKENS: Record<PresetMotion, CssVariables> = {
  full: {
    "--duration-fast": "160ms",
    "--duration-base": "200ms",
    "--duration-slow": "320ms",
    "--duration-instant": "100ms",
    "--duration-standard": "240ms",
    "--duration-considered": "480ms",
    "--duration-spring": "440ms",
  },
  calm: {
    "--duration-fast": "120ms",
    "--duration-base": "150ms",
    "--duration-slow": "240ms",
    "--duration-instant": "80ms",
    "--duration-standard": "160ms",
    "--duration-considered": "300ms",
    "--duration-spring": "300ms",
  },
  none: {
    "--duration-fast": "0ms",
    "--duration-base": "0ms",
    "--duration-slow": "0ms",
    "--duration-instant": "0ms",
    "--duration-standard": "0ms",
    "--duration-considered": "0ms",
    "--duration-spring": "0ms",
  },
};

function optionIndex<T extends string>(options: readonly PresetOption<T>[], value: T): number {
  return options.findIndex((option) => option.value === value);
}

function toBase62(value: number): string {
  if (!Number.isInteger(value) || value < 0) return "";
  if (value === 0) return BASE62[0];
  let rest = value;
  let result = "";
  while (rest > 0) {
    result = BASE62[rest % 62] + result;
    rest = Math.floor(rest / 62);
  }
  return result;
}

function fromBase62(value: string): number | null {
  let result = 0;
  for (const character of value) {
    const digit = BASE62_INDEX.get(character);
    if (digit === undefined) return null;
    result = result * 62 + digit;
  }
  return result;
}

function checksum(value: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return toBase62(hash % CHECKSUM_MOD).padStart(2, "0");
}

export function encodePreset(preset: Preset): string {
  const theme = optionIndex(PRESET_THEME_OPTIONS, preset.theme);
  const accent = optionIndex(PRESET_ACCENT_OPTIONS, preset.accent);
  const density = optionIndex(PRESET_DENSITY_OPTIONS, preset.density);
  const radius = optionIndex(PRESET_RADIUS_OPTIONS, preset.radius);
  const motion = optionIndex(PRESET_MOTION_OPTIONS, preset.motion);
  if ([theme, accent, density, radius, motion].some((index) => index < 0)) {
    throw new Error("Preset contains an unknown option.");
  }
  const value = theme | (accent << 2) | (density << 5) | (radius << 7) | (motion << 9);
  const payload = toBase62(value).padStart(2, "0");
  return `${PREFIX}-${payload}-${checksum(`${PREFIX}-${payload}`)}`;
}

export function decodePreset(code: string): Preset | null {
  const match = /^u1-([0-9A-Za-z]{2})-([0-9A-Za-z]{2})$/.exec(code.trim());
  if (!match) return null;
  const payload = match[1];
  if (checksum(`${PREFIX}-${payload}`) !== match[2]) return null;
  const value = fromBase62(payload);
  if (value === null || value > MAX_PRESET_VALUE) return null;
  const theme = THEME_VALUES[value & 0b11];
  const accent = ACCENT_VALUES[(value >> 2) & 0b111];
  const density = DENSITY_VALUES[(value >> 5) & 0b11];
  const radius = RADIUS_VALUES[(value >> 7) & 0b11];
  const motion = MOTION_VALUES[(value >> 9) & 0b11];
  if (!theme || !accent || !density || !radius || !motion) return null;
  return { theme, accent, density, radius, motion };
}

export function presetCssVariables(preset: Preset, theme: "light" | "dark" = "light"): CssVariables {
  return {
    ...DENSITY_TOKENS[preset.density],
    ...RADIUS_TOKENS[preset.radius],
    ...MOTION_TOKENS[preset.motion],
    ...ACCENT_TOKENS[preset.accent][theme],
  };
}

export function presetCssRules(preset: Preset): Record<string, CssVariables> {
  const lightAccent = ACCENT_TOKENS[preset.accent].light;
  const darkAccent = ACCENT_TOKENS[preset.accent].dark;
  return {
    ":root": presetCssVariables(preset, "light"),
    [`:root[data-accent="${preset.accent}"]`]: lightAccent,
    ':root:is([data-theme="dark"], .dark)': darkAccent,
    [`:root:is([data-theme="dark"], .dark)[data-accent="${preset.accent}"]`]: darkAccent,
  };
}

export function presetRootSnippet(preset: Preset): string {
  const attributes = [
    preset.theme === "system" ? null : `data-theme="${preset.theme}"`,
    `data-accent="${preset.accent}"`,
  ].filter(Boolean);
  return `<html ${attributes.join(" ")}>`;
}

export function presetInstallCommand(code = encodePreset(DEFAULT_PRESET)): string {
  return `npx shadcn@latest add https://ui.orabit.net/presets/${code}.json`;
}

export function buildPresetRegistryItem(preset: Preset, code = encodePreset(preset)) {
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: `uiora-preset-${code.toLowerCase()}`,
    type: "registry:style" as const,
    title: `uiora preset ${code}`,
    description: `uiora preset: ${preset.theme} theme, ${preset.accent} accent, ${preset.density} density, ${preset.radius} radius, ${preset.motion} motion.`,
    css: presetCssRules(preset),
    meta: {
      uioraPreset: {
        version: 1,
        code,
        ...preset,
      },
    },
  };
}
