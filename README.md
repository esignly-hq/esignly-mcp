# `@esignly-hq/mcp` — Official eSignly MCP Connector & Stdio Bridge

Connect **Claude, ChatGPT, Cursor, VS Code, Codex, Gemini CLI, and Antigravity** to eSignly's electronic signature & AI Contract Intelligence platform.

- **Hosted Streamable HTTP MCP Endpoint (recommended):** `https://acc.esignly.com/mcp`
- **OAuth 2.1 Discovery:** `https://acc.esignly.com/.well-known/oauth-authorization-server` (supports PKCE + Dynamic Client Registration — zero manual tokens needed for OAuth clients!)
- **Gateway Metadata:** `https://acc.esignly.com/mcp/gateway`

## Option 1: Direct Remote MCP (Zero Install — Claude, ChatGPT, Cursor, VS Code)

```json
{
  "mcpServers": {
    "esignly": {
      "type": "http",
      "url": "https://acc.esignly.com/mcp"
    }
  }
}
```

For clients using API-key Bearer auth instead of browser OAuth 2.1:

```json
{
  "mcpServers": {
    "esignly": {
      "type": "http",
      "url": "https://acc.esignly.com/mcp",
      "headers": {
        "Authorization": "Bearer ${ESIGNLY_API_KEY}"
      }
    }
  }
}
```

## Option 2: Stdio Bridge (`npx -y @esignly-hq/mcp`)

```json
{
  "mcpServers": {
    "esignly": {
      "command": "npx",
      "args": ["-y", "@esignly-hq/mcp"],
      "env": {
        "ESIGNLY_API_KEY": "your-esignly-api-key"
      }
    }
  }
}
```

## Security & Privacy
- Never share raw eSignly passwords or private signing links in prompts.
- Every tool call respects the connected account's plan entitlements, role permissions, credits, and Legal Center approvals.
- Documentation: https://www.esignly.com/mcp-guide.html
