import { randomBytes } from "node:crypto";
import { getDb } from "@/lib/db";
import { mcpClient } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

interface RegistrationRequest {
  redirect_uris?: string[];
  client_name?: string;
}

export async function POST(request: Request) {
  let body: RegistrationRequest;
  try {
    body = (await request.json()) as RegistrationRequest;
  } catch {
    return Response.json({ error: "invalid_client_metadata" }, { status: 400 });
  }

  const redirectUris = (body.redirect_uris ?? []).filter((uri) => {
    try {
      const parsed = new URL(uri);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  });
  if (redirectUris.length === 0) {
    return Response.json(
      { error: "invalid_redirect_uri", error_description: "At least one http(s) redirect URI is required." },
      { status: 400 },
    );
  }

  const clientId = `mcp_${randomBytes(16).toString("hex")}`;
  const db = getDb();
  await db.insert(mcpClient).values({
    clientId,
    clientName: body.client_name?.slice(0, 80) ?? "MCP client",
    redirectUris,
  });

  return Response.json(
    {
      client_id: clientId,
      client_id_issued_at: Math.floor(Date.now() / 1000),
      client_name: body.client_name ?? "MCP client",
      redirect_uris: redirectUris,
      token_endpoint_auth_method: "none",
      grant_types: ["authorization_code"],
      response_types: ["code"],
    },
    { status: 201 },
  );
}
