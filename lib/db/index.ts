import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { databaseUrl } from "../config";

let cached: { key: string; db: ReturnType<typeof build> } | null = null;

function build(connectionString: string) {
  const pool = new Pool({ connectionString, max: 10 });
  return drizzle(pool, { schema });
}

/**
 * 惰性创建连接池：构建期与页面预渲染不连接数据库。
 * 安装向导写入配置后连接串会变，这里按连接串缓存，配置一变就重建，
 * 因此完成安装后无需重启进程。
 */
export function getDb() {
  const connectionString = databaseUrl();
  if (!connectionString) {
    throw new Error("尚未完成安装：请先访问 /setup 配置数据库。");
  }
  if (!cached || cached.key !== connectionString) {
    cached = { key: connectionString, db: build(connectionString) };
  }
  return cached.db;
}

export { schema };
