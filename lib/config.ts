import { mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * 运行期配置来源
 * ---------------------------------------------------------------------------
 * 优先读环境变量，其次读安装向导写入的文件。文件放在容器卷里，容器重建不丢。
 * 这里刻意只用 node:fs 与相对路径，避免在安装完成前依赖数据库或框架。
 */
export interface StoredConfig {
  siteUrl: string;
  databaseUrl: string;
  authSecret: string;
  installedAt: string;
}

const CONFIG_DIR = process.env.UIORA_CONFIG_DIR ?? path.join(process.cwd(), "config");
export const CONFIG_FILE = path.join(CONFIG_DIR, "setup.json");

/** 按 mtime 缓存：安装向导写入后，其他模块实例也能立即看到。 */
let cache: { mtimeMs: number; config: StoredConfig | null } | undefined;

/** 安装向导写入的配置；未安装返回 null。 */
export function storedConfig(): StoredConfig | null {
  let mtimeMs = -1;
  try {
    mtimeMs = statSync(CONFIG_FILE).mtimeMs;
  } catch {
    mtimeMs = -1;
  }
  if (cache && cache.mtimeMs === mtimeMs) return cache.config;

  let config: StoredConfig | null = null;
  if (mtimeMs !== -1) {
    try {
      const parsed = JSON.parse(readFileSync(CONFIG_FILE, "utf8")) as Partial<StoredConfig>;
      if (parsed.databaseUrl && parsed.authSecret) {
        config = {
          siteUrl: parsed.siteUrl ?? "https://ui.orabit.net",
          databaseUrl: parsed.databaseUrl,
          authSecret: parsed.authSecret,
          installedAt: parsed.installedAt ?? new Date().toISOString(),
        };
      }
    } catch {
      config = null;
    }
  }
  cache = { mtimeMs, config };
  return config;
}

export function isInstalled(): boolean {
  return storedConfig() !== null;
}

/** 环境变量优先，便于 CI 与容器覆盖安装向导。 */
export function databaseUrl(): string {
  const env = process.env.DATABASE_URL?.trim();
  if (env) return env;
  return storedConfig()?.databaseUrl ?? "";
}

/**
 * 安装向导用来判断数据库连接是否已由环境变量提供。
 * 只返回连接串本身，不下发到浏览器；页面侧只展示脱敏后的主机与库名。
 */
export function envDatabaseUrl(): string {
  return process.env.DATABASE_URL?.trim() ?? "";
}

export function authSecret(): string {
  const env = process.env.BETTER_AUTH_SECRET?.trim();
  if (env) return env;
  return storedConfig()?.authSecret ?? "development-only-secret";
}

export function siteUrl(): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (env) return env.replace(/\/+$/, "");
  return (storedConfig()?.siteUrl ?? "https://ui.orabit.net").replace(/\/+$/, "");
}

/** registry 产物地址：详情页“查看源码”直接指向分发源站，而不是站点自身的 /r 代理。 */
export function registryUrl(): string {
  const env = process.env.UIORA_REGISTRY_URL?.trim();
  return (env || "https://registry.orabit.net").replace(/\/+$/, "");
}

/** 安装完成时落盘；目录不可写时抛错，由接口转成可读提示。 */
export function writeStoredConfig(config: StoredConfig) {
  mkdirSync(CONFIG_DIR, { recursive: true });
  writeFileSync(CONFIG_FILE, `${JSON.stringify(config, null, 2)}\n`, { mode: 0o600 });
  cache = { mtimeMs: statSync(CONFIG_FILE).mtimeMs, config };
}

/** 安装前先确认配置目录可写，避免建完管理员却存不下配置。 */
export function assertConfigWritable() {
  mkdirSync(CONFIG_DIR, { recursive: true });
  const probe = path.join(CONFIG_DIR, ".write-test");
  writeFileSync(probe, "");
  unlinkSync(probe);
}
