#!/usr/bin/env node
import { createInterface } from "node:readline";

const VERSION = "1.0.0";
const DEFAULT_MCP_URL = "https://acc.esignly.com/mcp";

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(`esignly-mcp v${VERSION}
Stdio-to-Streamable-HTTP bridge for the hosted eSignly MCP server.

Environment variables:
  ESIGNLY_MCP_URL       Remote MCP endpoint (default: ${DEFAULT_MCP_URL})
  ESIGNLY_API_KEY       User-approved eSignly API key sent as Authorization Bearer / X-API-Key
  ESIGNLY_BEARER_TOKEN  Optional OAuth 2.1 access token (overrides ESIGNLY_API_KEY)
`);
  process.exit(0);
}

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  console.log(VERSION);
  process.exit(0);
}

export async function forwardJsonRpc({ url, token, apiKey, payload, sessionId, fetchImpl = fetch }) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": `esignly-mcp/${VERSION}`,
  };
  const bearer = (token || apiKey || "").trim();
  if (bearer) {
    headers.Authorization = `Bearer ${bearer}`;
  }
  if ((apiKey || "").trim()) {
    headers["X-API-Key"] = apiKey.trim();
  }
  if (sessionId) {
    headers["Mcp-Session-Id"] = sessionId;
  }

  const response = await fetchImpl(url, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  const nextSessionId = response.headers.get("mcp-session-id") || sessionId || "";
  const contentType = (response.headers.get("content-type") || "").toLowerCase();

  if (response.status === 202 || response.status === 204) {
    return { messages: [], sessionId: nextSessionId };
  }

  const rawText = await response.text();
  if (!response.ok) {
    return {
      messages: [
        {
          jsonrpc: "2.0",
          id: payload?.id ?? null,
          error: {
            code: -32000,
            message: `eSignly MCP HTTP ${response.status}: ${rawText.slice(0, 400) || response.statusText}`,
          },
        },
      ],
      sessionId: nextSessionId,
    };
  }

  if (contentType.includes("text/event-stream")) {
    const messages = [];
    for (const block of rawText.split(/\r?\n\r?\n/)) {
      const dataLines = block
        .split(/\r?\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trimStart());
      if (dataLines.length === 0) {
        continue;
      }
      const joined = dataLines.join("\n").trim();
      if (!joined || joined === "[DONE]") {
        continue;
      }
      messages.push(JSON.parse(joined));
    }
    return { messages, sessionId: nextSessionId };
  }

  if (!rawText.trim()) {
    return { messages: [], sessionId: nextSessionId };
  }
  const parsed = JSON.parse(rawText);
  return {
    messages: Array.isArray(parsed) ? parsed : [parsed],
    sessionId: nextSessionId,
  };
}

export function runStdioBridge({
  url = process.env.ESIGNLY_MCP_URL || DEFAULT_MCP_URL,
  token = process.env.ESIGNLY_BEARER_TOKEN || "",
  apiKey = process.env.ESIGNLY_API_KEY || "",
  input = process.stdin,
  output = process.stdout,
  fetchImpl = fetch,
} = {}) {
  let sessionId = "";
  const rl = createInterface({ input, crlfDelay: Infinity });

  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return;
    }
    let payload;
    try {
      payload = JSON.parse(trimmed);
    } catch {
      output.write(`${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } })}\n`);
      return;
    }

    try {
      const result = await forwardJsonRpc({ url, token, apiKey, payload, sessionId, fetchImpl });
      if (result.sessionId) {
        sessionId = result.sessionId;
      }
      for (const msg of result.messages) {
        output.write(`${JSON.stringify(msg)}\n`);
      }
    } catch (err) {
      if (payload?.id !== undefined) {
        output.write(`${JSON.stringify({ jsonrpc: "2.0", id: payload.id, error: { code: -32603, message: String(err) } })}\n`);
      }
    }
  });

  return rl;
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());
if (isMain) {
  runStdioBridge();
}
