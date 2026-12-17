# Pro access and 401 retry

Pro source never ships inside this skill. Two credential types work:

- A `uiora_pro_...` personal access token (PAT) created at
  `https://ui.orabit.net/account/pro-access`.
- An OAuth access token issued to an MCP client after the browser login flow.

MCP access tokens last 30 days. A PAT is revoked when the account loses Pro
entitlement, for example after a refund; revocation blocks future upgrades and
MCP reads, but cannot take back source already downloaded into a repository.

## 1. Confirm the 401

Free tools work anonymously. Calling `get_component` for a Pro item without a
token returns:

```bash
curl -i -X POST https://ui.orabit.net/api/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_component","arguments":{"name":"spotlight-card"}}}'
```

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer resource_metadata="https://ui.orabit.net/.well-known/oauth-protected-resource"

{"jsonrpc":"2.0","id":null,"error":{"code":-32001,"message":"Authentication required for Pro content.","data":{"resource_metadata":"https://ui.orabit.net/.well-known/oauth-protected-resource"}}}
```

Use the OAuth flow advertised by `resource_metadata`, or create a PAT and keep it
out of the repository:

```bash
export UIORA_PRO_TOKEN="uiora_pro_..."
```

## 2. Retry the MCP call with the Bearer token

Initialize first (no token needed), then call the tool with
`Authorization: Bearer`. The server is stateless, so no session id is required.

```bash
curl -X POST https://ui.orabit.net/api/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"uiora-check","version":"1.0.0"}}}'

curl -X POST https://ui.orabit.net/api/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "Authorization: Bearer $UIORA_PRO_TOKEN" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"get_component","arguments":{"name":"spotlight-card"}}}'
```

If the client keeps a session, reuse the `Mcp-Session-Id` response header and send
the token on every request.

The two Pro surfaces report entitlement failures differently:

- **MCP**: a missing, expired, or revoked token returns HTTP 401. A valid token
  without an active Pro entitlement returns a normal `tools/call` response with
  `isError: true` and text `Pro plan required for "<name>".` — not an HTTP 403.
- **Private registry download** (`/r/pro/<name>.json`): a missing or invalid
  token returns HTTP 401; a valid token without entitlement returns HTTP 403 with
  `{"error":"Pro plan required."}`.

## 3. Install Pro items with the shadcn CLI

Add the private registry to `components.json`, then install with the
`@uiora-pro/<name>` namespace:

```json
{
  "registries": {
    "@uiora": "https://registry.orabit.net/r/{name}.json",
    "@uiora-pro": {
      "url": "https://registry.orabit.net/r/pro/{name}.json",
      "headers": { "Authorization": "Bearer ${UIORA_PRO_TOKEN}" }
    }
  }
}
```

```bash
npx shadcn@latest add @uiora-pro/spotlight-card
```

Never commit the expanded token. Keep `UIORA_PRO_TOKEN` in the environment or a
local `.env` file that is ignored by git.

## 4. Read the integration contract before writing code

`get_component` for a Pro item returns two extra facts:

- `Status: stable | beta | experimental` and `Tier: pro`.
- An `## Integration contract` section: callback signatures, whether the
  component or the consumer owns state, the default failure behavior, and which
  demo data files must be replaced.

Treat that section as the only source of truth for the item's API surface. Do
not infer callback names or state ownership from screenshots, file names, or
similar-looking free components. If the contract is missing, ask the maintainer
before integrating; never invent one. Block and screen contracts are mandatory
at publish time.
