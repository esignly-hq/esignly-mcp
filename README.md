# `@esignly-hq/mcp` — Official eSignly MCP Connector & Stdio Bridge

[![npm version](https://img.shields.io/npm/v/@esignly-hq/mcp?label=npm%20%40esignly-hq%2Fmcp)](https://www.npmjs.com/package/@esignly-hq/mcp)
[![MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.esignly--hq%2Fesignly--mcp-0369a1)](https://registry.modelcontextprotocol.io/v0.1/servers?search=esignly)
[![Glama](https://img.shields.io/badge/Glama-Listed-0f172a)](https://glama.ai/mcp/connectors/com.esignly.acc/e-signly)
[![mcp.so](https://img.shields.io/badge/mcp.so-59%20Tools%20Verified-16a34a)](https://mcp.so/servers/esignly)
[![Grok Build](https://img.shields.io/badge/Grok%20Build-Live-111827)](https://grok-build.directory/plugins/esignly-mcp)
[![mcpservers.org](https://img.shields.io/badge/mcpservers.org-Listed-2563eb)](https://mcpservers.org/servers/esignly-hq/esignly-mcp)
[![n8n Community Node](https://img.shields.io/npm/v/n8n-nodes-esignly?label=n8n-nodes-esignly)](https://www.npmjs.com/package/n8n-nodes-esignly)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-esignly-hq-esignly-mcp-ae31c821/badge.svg)](https://www.tensorblock.co/mcp/servers/github-esignly-hq-esignly-mcp-ae31c821)


Connect **ChatGPT, Claude, Cursor, VS Code, Codex, Gemini CLI, Antigravity, and n8n** to the official **eSignly eSignature MCP server** for electronic signatures, reusable templates, **eSignly eSignature automation in n8n**, and AI Contract Intelligence.

> **Choosing a setup?** Compare OAuth 2.1 Remote MCP, local stdio, and the Official n8n Verified Node side-by-side: **[eSignature MCP Server Setup Comparison (ChatGPT vs Claude vs Cursor vs VS Code vs n8n)](https://www.esignly.com/mcp-setup-comparison.html)**

### One-Click Install

[![Install in Cursor](https://img.shields.io/badge/Cursor-Add%20eSignly%20MCP-0f172a?style=for-the-badge)](cursor://anysphere.cursor-deeplink/mcp/install?name=esignly&config=eyJ1cmwiOiJodHRwczovL2FjYy5lc2lnbmx5LmNvbS9tY3AifQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS%20Code-Install%20eSignly%20MCP-007ACC?style=for-the-badge)](vscode:mcp/install?%7B%22name%22%3A%22esignly%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Facc.esignly.com%2Fmcp%22%7D)
[![Open eSignly MCP Guide](https://img.shields.io/badge/Docs-MCP%20Setup%20Guide-0369a1?style=for-the-badge)](https://www.esignly.com/mcp-guide.html)

---

## Live Endpoints

- **Hosted Streamable HTTP MCP Endpoint (recommended):** `https://acc.esignly.com/mcp`
- **OAuth 2.1 Discovery (PKCE + Dynamic Client Registration):** `https://acc.esignly.com/.well-known/oauth-authorization-server`
- **Gateway Metadata:** `https://acc.esignly.com/mcp/gateway`
- **OpenAPI 3.1 Specification:** `https://acc.esignly.com/api/v1/openapi.json`

---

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

## Option 2: Codex / Antigravity (`config.toml`)

```toml
[mcp_servers.esignly]
url = "https://acc.esignly.com/mcp"
```

## Option 3: Local Stdio Bridge (`npx -y @esignly-hq/mcp`)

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

## Ecosystem Integrations
- **Official MCP Registry:** `io.github.esignly-hq/esignly-mcp`
- **n8n Workflow Automation & AI Agent Tool:** `n8n-nodes-esignly` (`npm` — supports `usableAsTool: true`)
- **Guides & Docs:** [MCP Guide](https://www.esignly.com/mcp-guide.html) · [n8n Integration](https://www.esignly.com/integration-n8n.html) · [REST API Docs](https://www.esignly.com/api-docs.html)

## Security & Privacy
- Never share raw eSignly passwords or private signing links in prompts.
- Every tool call enforces the connected account's plan entitlements, role permissions, fair-use/prepaid credits, and Legal Center approvals.
- Support: `help@esignly.com` · Privacy Policy: https://www.esignly.com/privacy-policy.html


## Direct Workspace & Plan Upgrade Links
- **Generate API Keys (for local stdio):** https://acc.esignly.com/?pane=api-settings&ref=esignly_mcp
- **Upgrade Plan / Increase Monthly Credits:** https://acc.esignly.com/?pane=pricing&ref=esignly_mcp
- **Prepaid Credits & Auto Top-Up:** https://acc.esignly.com/?pane=transactions&ref=esignly_mcp
- **Enable AI Contract Intelligence:** https://acc.esignly.com/?pane=contract-intelligence&ref=esignly_mcp
