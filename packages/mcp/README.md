# FreeUI MCP

Give a coding agent access to the same React components, backgrounds and footers as the FreeUI CLI. Its three tools work from the installed catalog and run locally.

| Tool | What it does |
| --- | --- |
| `search_components` | Find components by words, category or slug. Omit `query` to list the catalog. |
| `get_component` | Get a description, the complete file list and the CLI install command for a slug. |
| `read_source` | Read a bundled text file. Pass the returned `nextOffset` to continue until it is `null`. |

Use `freeui add <slug>` to copy a whole component with its fonts, images, other assets and license notices.

## Prepare the development checkout

From the FreeUI repository root with Node.js 24 or later, run

```sh
npm ci
npm run build:catalog
```

Rebuild the catalog after changing a component. The packaged server requires Node.js 22 or later.

## Connect over stdio

Give your MCP client the executable `node` and the absolute path to `packages/mcp/bin/freeui-mcp.mjs` as its single argument. A client using the `mcpServers` configuration format accepts

```json
{
  "mcpServers": {
    "freeui": {
      "command": "node",
      "args": ["/absolute/path/to/freeui/packages/mcp/bin/freeui-mcp.mjs"]
    }
  }
}
```

Replace the example path with your checkout path. The client starts and stops the server.

## Connect over local HTTP

Start the server from the checkout and keep this terminal open.

```sh
npm exec --offline -- freeui-mcp --http
```

Choose Streamable HTTP in your client and enter `http://127.0.0.1:4340/mcp`. To use another port, pass it after `--http`. This development endpoint accepts connections from the same computer.

Try asking your agent to find the sand background, list its files and explain how its animation works.
