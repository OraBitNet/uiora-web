import { createHash, randomBytes } from "node:crypto";

const PREFIX = "uiora_pro_";

export interface GeneratedToken {
  /** 只在创建时返回一次，之后只保存 hash。 */
  plain: string;
  prefix: string;
  hash: string;
}

export function generateApiToken(): GeneratedToken {
  const secret = randomBytes(32).toString("base64url");
  const plain = `${PREFIX}${secret}`;
  return {
    plain,
    prefix: plain.slice(0, PREFIX.length + 6),
    hash: hashToken(plain),
  };
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function bearerFrom(request: Request): string | null {
  const header = request.headers.get("authorization");
  if (!header) return null;
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match?.[1] ?? null;
}

export const TOKEN_PREFIX = PREFIX;
