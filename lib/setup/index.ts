import { randomBytes } from "node:crypto";
import path from "node:path";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import * as schema from "@/lib/db/schema";
import { user } from "@/lib/db/schema";
import { isInstalled, writeStoredConfig, type StoredConfig } from "@/lib/config";

/**
 * 首次安装
 * ---------------------------------------------------------------------------
 * 安装向导在数据库建表、创建 owner 账号，并把配置写入 config/setup.json。
 * 这些操作都绕开全局连接池，使用请求里传入的连接串，因此安装完成前站点也能启动。
 */

const POSTGRES = /^(?:postgres|postgresql):\/\//i;

export function isPostgresUrl(value: unknown): value is string {
  return typeof value === "string" && POSTGRES.test(value.trim());
}

export interface ProbeResult {
  version: string;
  extensions: string[];
  tables: number;
}

export async function probeDatabase(connectionString: string): Promise<ProbeResult> {
  const pool = new Pool({
    connectionString,
    max: 1,
    connectionTimeoutMillis: 8000,
  });
  try {
    const client = await pool.connect();
    try {
      const version = await client.query<{ v: string }>("select version() as v");
      const extensions = await client.query<{ extname: string }>(
        "select extname from pg_extension",
      );
      const tables = await client.query<{ c: number }>(
        "select count(*)::int as c from information_schema.tables where table_schema = 'public'",
      );
      return {
        version: version.rows[0]?.v?.split(" ").slice(0, 2).join(" ") ?? "PostgreSQL",
        extensions: extensions.rows.map((row) => row.extname),
        tables: tables.rows[0]?.c ?? 0,
      };
    } finally {
      client.release();
    }
  } finally {
    await pool.end();
  }
}

export interface InitResult extends ProbeResult {
  created: string[];
  missing: string[];
}

/** 建扩展并执行迁移；扩展需要权限，失败时只记录，不阻断迁移。 */
export async function initializeDatabase(connectionString: string): Promise<InitResult> {
  const pool = new Pool({
    connectionString,
    max: 2,
    connectionTimeoutMillis: 8000,
  });
  const created: string[] = [];

  try {
    const client = await pool.connect();
    try {
      for (const extension of ["vector", "pgcrypto"]) {
        try {
          await client.query(`create extension if not exists "${extension}"`);
          created.push(extension);
        } catch {
          // 权限不足时留给数据库管理员处理，下面的检查会报告缺失。
        }
      }
    } finally {
      client.release();
    }

    await migrate(drizzle(pool, { schema }), {
      migrationsFolder: path.join(process.cwd(), "drizzle"),
    });

    const probe = await probeDatabase(connectionString);
    const missing = ["vector", "pgcrypto"].filter(
      (extension) => !probe.extensions.includes(extension),
    );
    return { ...probe, created, missing };
  } finally {
    await pool.end();
  }
}

export function generateSecret() {
  return randomBytes(32).toString("base64");
}

/**
 * 安装向导展示用：只暴露主机、端口与库名，绝不把用户名或密码下发到浏览器。
 */
export function describeDatabaseUrl(connectionString: string): string {
  try {
    const url = new URL(connectionString);
    const database = url.pathname.replace(/^\//, "");
    return `${url.hostname}${url.port ? `:${url.port}` : ""}${database ? `/${database}` : ""}`;
  } catch {
    return "已通过环境变量配置";
  }
}

export interface OwnerInput {
  connectionString: string;
  siteUrl: string;
  secret: string;
  email: string;
  password: string;
  name: string;
}

/** 用一次性实例创建账号，避免依赖尚未加载新配置的全局 auth。 */
export async function createOwner(input: OwnerInput) {
  const pool = new Pool({ connectionString: input.connectionString, max: 2 });
  try {
    const db = drizzle(pool, { schema });
    const setupAuth = betterAuth({
      database: drizzleAdapter(db, { provider: "pg", schema }),
      secret: input.secret,
      baseURL: input.siteUrl,
      emailAndPassword: { enabled: true },
      advanced: {
        database: { generateId: () => crypto.randomUUID() },
      },
    });

    await setupAuth.api.signUpEmail({
      body: { email: input.email, password: input.password, name: input.name },
    });

    await db
      .update(user)
      .set({ staffRole: "owner" })
      .where(eq(user.email, input.email));
  } finally {
    await pool.end();
  }
}

export function completeInstallation(config: StoredConfig) {
  writeStoredConfig(config);
}

export { isInstalled };
