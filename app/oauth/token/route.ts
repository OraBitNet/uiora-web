import { consumeAuthorizationCode, issueMcpToken } from "@/lib/mcp/oauth";

export const dynamic = "force-dynamic";

function bad(error: string, description?: string) {
  return Response.json(
    { error, error_description: description },
    { status: 400, headers: { "cache-control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let params: URLSearchParams;
  if (contentType.includes("application/json")) {
    const json = (await request.json()) as Record<string, string>;
    params = new URLSearchParams(json);
  } else {
    params = new URLSearchParams(await request.text());
  }

  if (params.get("grant_type") !== "authorization_code") {
    return bad("unsupported_grant_type");
  }

  const code = params.get("code") ?? "";
  const clientId = params.get("client_id") ?? "";
  const redirectUri = params.get("redirect_uri") ?? "";
  const codeVerifier = params.get("code_verifier") ?? "";
  if (!code || !clientId || !redirectUri || !codeVerifier) {
    return bad("invalid_request");
  }

  const record = await consumeAuthorizationCode({
    code,
    clientId,
    redirectUri,
    codeVerifier,
  });
  if (!record) return bad("invalid_grant");

  const accessToken = await issueMcpToken({
    clientId,
    userId: record.userId,
    scope: record.scope,
  });

  return Response.json(
    {
      access_token: accessToken,
      token_type: "Bearer",
      expires_in: 30 * 24 * 60 * 60,
      scope: record.scope,
    },
    { headers: { "cache-control": "no-store", pragma: "no-cache" } },
  );
}
