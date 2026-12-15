import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { twoFactor } from "better-auth/plugins";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@/lib/db/schema";
import { authSecret, databaseUrl, siteUrl } from "@/lib/config";

/** 会话有效期 30 分钟；updateAge 让活跃会话滑动续期，管理端另有绝对 30 分钟上限。 */
const SESSION_TTL_SECONDS = 30 * 60;

/**
 * 配置来自环境变量或安装向导写入的 config/setup.json。
 * 未安装时用占位连接串，保证构建期与首页可正常导入。
 */
function build() {
  const pool = new Pool({
    connectionString: databaseUrl() || "postgres://uiora:uiora@127.0.0.1:5432/uiora",
    max: 10,
  });
  const db = drizzle(pool, { schema });

  // 允许同一份部署同时通过 IP、临时域名与正式域名访问，逗号分隔。
  const trustedOrigins = (process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return betterAuth({
    appName: "uiora",
    database: drizzleAdapter(db, { provider: "pg", schema }),
    secret: authSecret(),
    baseURL: siteUrl(),
    ...(trustedOrigins.length > 0 ? { trustedOrigins } : {}),
    emailAndPassword: {
      enabled: true,
    },
    session: {
      expiresIn: SESSION_TTL_SECONDS,
      updateAge: 60,
    },
    plugins: [
      // 管理员强制 TOTP；普通用户也可以在账户安全页自行开启。
      twoFactor({
        issuer: "uiora",
        allowPasswordless: true,
      }),
    ],
    // schema 的主键都是 uuid；Better Auth 默认生成 base62 字符串，必须覆盖。
    advanced: {
      database: {
        generateId: () => crypto.randomUUID(),
      },
    },
  });
}

export type Auth = ReturnType<typeof build>;

let cached: { key: string; auth: Auth } | null = null;

/**
 * 安装向导写入配置后实例会失效，因此按配置指纹缓存。
 * 调用方必须在请求内取用，不要把它保存到模块级常量。
 */
export function getAuth(): Auth {
  const key = [databaseUrl(), authSecret(), siteUrl()].join("|");
  if (!cached || cached.key !== key) cached = { key, auth: build() };
  return cached.auth;
}
