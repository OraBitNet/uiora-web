import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { getDb } from "@/lib/db";
import { mcpClient, mcpGrant } from "@/lib/db/schema";
import { getAuth } from "@/lib/auth";
import { createAuthorizationCode, SITE_URL } from "@/lib/mcp/oauth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const clientId = url.searchParams.get("client_id") ?? "";
  const redirectUri = url.searchParams.get("redirect_uri") ?? "";
  const responseType = url.searchParams.get("response_type") ?? "";
  const state = url.searchParams.get("state") ?? "";
  const codeChallenge = url.searchParams.get("code_challenge") ?? "";
  const codeChallengeMethod = url.searchParams.get("code_challenge_method") ?? "S256";
  const scope = url.searchParams.get("scope") ?? "mcp:read";

  if (!clientId || !redirectUri || responseType !== "code") {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }
  if (!codeChallenge || codeChallengeMethod !== "S256") {
    return Response.json(
      { error: "invalid_request", error_description: "PKCE with S256 is required." },
      { status: 400 },
    );
  }

  const db = getDb();
  const clients = await db
    .select({ redirectUris: mcpClient.redirectUris })
    .from(mcpClient)
    .where(eq(mcpClient.clientId, clientId))
    .limit(1);
  const registered = (clients[0]?.redirectUris ?? []) as string[];
  if (!registered.includes(redirectUri)) {
    return Response.json({ error: "invalid_redirect_uri" }, { status: 400 });
  }

  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) {
    const self = `${SITE_URL}/oauth/authorize${url.search}`;
    return Response.redirect(`${SITE_URL}/login?redirect=${encodeURIComponent(self)}`, 302);
  }

  const code = await createAuthorizationCode({
    clientId,
    userId: session.user.id,
    redirectUri,
    codeChallenge,
    scope,
  });
  await db.insert(mcpGrant).values({
    clientId,
    userId: session.user.id,
    scope,
    expiresAt: null,
  });

  const destination = new URL(redirectUri);
  destination.searchParams.set("code", code);
  if (state) destination.searchParams.set("state", state);
  return Response.redirect(destination.toString(), 302);
}
