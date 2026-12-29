# MCP server

Read only. It passes requests to `https://worldskimap.com/api/v1` and stores nothing. Node 18 or later, no dependencies, no key.

Add this to the configuration of your MCP client (Claude Desktop: `claude_desktop_config.json`, Cursor: `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "worldskimap": {
      "command": "npx",
      "args": ["-y", "github:shing19/worldskimap-open-data"]
    }
  }
}
```

Claude Code:

```bash
claude mcp add worldskimap -- npx -y github:shing19/worldskimap-open-data
```

From a clone: `node mcp/server.mjs`.

| Tool | What it does |
| --- | --- |
| `search_resorts` | Resorts by place, runs, snow, pass and price |
| `get_resort` | Everything on one resort |
| `search_places` | Towns and regions with the same name, told apart |
| `compare_resorts` | 2 to 4 resorts side by side |
| `compare_passes_and_day_tickets` | A trip on each season pass and with day tickets |

The tools are read from [`openapi/openapi.json`](../openapi/openapi.json).
