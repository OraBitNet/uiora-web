import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { mcpToken, oauthCode } from "@/lib/db/schema";
import { findTokenOwner } from "@/lib/entitlements/access";
import { bearerFrom, hashToken } from "@/lib/tokens";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ui.orabit.net"
).replace(/\/+$/, "");

export const MCP_RESOURCE = `${SITE_URL}/api/mcp`;
export const SCOPES = ["mcp:read", "pro"] as const;

export function base64Url(buffer: Buffer) {
  return buffer.toString("base64url");
}

export function pkceChallenge(verifier: string) {
  return base64Url(createHash("sha256").update(verifier).digest());
}

export interface McpIdentity {
  userId: string;
  scope: string;
  clientId: string | null;
  kind: "oauth" | "pat";
}

/** 解析 MCP 请求的凭据：OAuth 访问令牌或账户 PAT。 */
export async function resolveMcpIdentity(request: Request): Promise<McpIdentity | null> {
  const token = bearerFrom(request);
  if (!token) return null;

  const db = getDb();
  const oauthRows = await db
    .select({
      userId: mcpToken.userId,
      clientId: mcpToken.clientId,
      scope: mcpToken.scope,
    })
    .from(mcpToken)
    .where(
      and(
        eq(mcpToken.tokenHash, hashToken(token)),
        isNull(mcpToken.revokedAt),
        gt(mcpToken.expiresAt, new Date()),
      ),
    )
    .limit(1);
  if (oauthRows[0]) {
    return { ...oauthRows[0], kind: "oauth" };
  }

  const pat = await findTokenOwner(token);
  if (pat) {
    return { userId: pat.userId, scope: "pro", clientId: null, kind: "pat" };
  }
  return null;
}

export async function createAuthorizationCode(input: {
  clientId: string;
  userId: string;
  redirectUri: string;
  codeChallenge: string;
  scope: string;
}) {
  const code = randomBytes(32).toString("base64url");
  const db = getDb();
  await db.insert(oauthCode).values({
    clientId: input.clientId,
    userId: input.userId,
    redirectUri: input.redirectUri,
    codeHash: hashToken(code),
    codeChallenge: input.codeChallenge,
    scope: input.scope,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });
  return code;
}

export async function consumeAuthorizationCode(input: {
  code: string;
  clientId: string;
  redirectUri: string;
  codeVerifier: string;
}) {
  const db = getDb();
  const rows = await db
    .select()
    .from(oauthCode)
    .where(
      and(
        eq(oauthCode.codeHash, hashToken(input.code)),
        eq(oauthCode.clientId, input.clientId),
        isNull(oauthCode.usedAt),
        gt(oauthCode.expiresAt, new Date()),
      ),
    )
    .limit(1);
  const record = rows[0];
  if (!record) return null;
  if (record.redirectUri !== input.redirectUri) return null;
  if (pkceChallenge(input.codeVerifier) !== record.codeChallenge) return null;

  await db.update(oauthCode).set({ usedAt: new Date() }).where(eq(oauthCode.id, record.id));
  return record;
}

export async function issueMcpToken(input: {
  clientId: string;
  userId: string;
  scope: string;
}) {
  const plain = `mcp_${randomBytes(32).toString("base64url")}`;
  const db = getDb();
  await db.insert(mcpToken).values({
    clientId: input.clientId,
    userId: input.userId,
    tokenHash: hashToken(plain),
    scope: input.scope,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });
  return plain;
}
