# LiveShoply MCP server

[![LiveShoply MCP connector](https://glama.ai/mcp/connectors/app.liveshoply/live-shoply-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/app.liveshoply/live-shoply-mcp)

Official public, read-only [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server for [LiveShoply](https://liveshoply.app/), the Shopify app for live shopping and shoppable video.

AI assistants (Claude, ChatGPT, Cursor, VS Code, Gemini CLI and other MCP clients) can query live USD plan limits, estimate monthly viewer minutes, compare 34 Shopify live shopping and shoppable video apps side by side, and search official LiveShoply FAQs with **no API key or login required**.

- **Website:** https://liveshoply.app/
- **Shopify App Store:** https://apps.shopify.com/liveshoply
- **Documentation:** https://docs.liveshoply.app/
- **Remote endpoint (Streamable HTTP):** `https://liveshoply.app/mcp`
- **Official MCP Registry:** `app.liveshoply/liveshoply` (v1.0.0, active)
- **Glama Connector:** https://glama.ai/mcp/connectors/app.liveshoply/live-shoply-mcp
- **Overview article:** https://liveshoply.app/blog/liveshoply-remote-mcp-server-for-ai-assistants/

## Glama MCP server listing

You can inspect LiveShoply MCP on [Glama](https://glama.ai/mcp/connectors/app.liveshoply/live-shoply-mcp) before connecting it locally:

- browse all 4 read-only tools and check the connector's quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## Available tools (4 read-only, no auth required)

| Tool | Type | What it returns |
| --- | --- | --- |
| `get_liveshoply_plans` | Read | Current USD plans (Free, Starter, Growth, Pro), annual pricing, viewer-minute allowances, shoppable video limits, total replay storage hours, overage caps, AI video scan caps, and included features. |
| `calculate_viewer_minutes` | Read | Estimated monthly viewer minutes and recommended LiveShoply plan based on shows per month, duration, average live viewers, and optional replay minutes. |
| `compare_live_shopping_apps` | Read | Side-by-side comparison of LiveShoply against 34 Shopify live shopping and shoppable video competitors (including LiveMeUp, Firework, Bambuser, Channelize, Videowise, Tolstoy, ReelUp, Whatnot, eBay Live, Palmstreet, Popshop Live, TalkShopLive, Livescale, and CommentSold/Videeo). Leave `competitor` empty to list all 34. |
| `search_liveshoply_faq` | Read | Keyword search across official LiveShoply FAQs covering streaming, OBS/RTMP, multistreaming, shoppable replays, AI captions/clips, Klaviyo, languages, and Shopify checkout. |

No merchant store data, credentials, or customer records are exposed or accepted.

## Option 1: Hosted remote server (recommended)

Connect directly via Streamable HTTP (`protocolVersion: 2025-03-26`, no installation required):

```
https://liveshoply.app/mcp
```

### Cursor / VS Code / Claude Desktop JSON config

```json
{
  "mcpServers": {
    "liveshoply": {
      "url": "https://liveshoply.app/mcp"
    }
  }
}
```

### Claude Code CLI

```bash
claude mcp add --transport http liveshoply https://liveshoply.app/mcp
```

## Option 2: Run locally (stdio bridge)

Requires Node.js 18+ and zero runtime dependencies. The bridge forwards newline-delimited JSON-RPC messages from `stdin`/`stdout` directly to `https://liveshoply.app/mcp` (override with `LIVESHOPLY_MCP_URL`).

```bash
git clone https://github.com/yavuzoktay/liveshoply-mcp.git
cd liveshoply-mcp
npm install
npm run build
node dist/index.js
```

### Local stdio MCP config

```json
{
  "mcpServers": {
    "liveshoply": {
      "command": "node",
      "args": ["/absolute/path/to/liveshoply-mcp/dist/index.js"]
    }
  }
}
```

### Docker

```bash
docker build -t liveshoply-mcp .
docker run -i --rm liveshoply-mcp
```

## License

MIT — Copyright (c) 2026 LiveShoply (Skytech Services LTD). Support: hello@liveshoply.app.
