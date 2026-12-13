import { MCP_RESOURCE, SCOPES, SITE_URL } from "@/lib/mcp/oauth";

export function GET() {
  return Response.json({
    resource: MCP_RESOURCE,
    authorization_servers: [SITE_URL],
    scopes_supported: [...SCOPES],
    bearer_methods_supported: ["header"],
    resource_documentation: `${SITE_URL}/docs/ai`,
    resource_name: "uiora MCP",
  });
}
