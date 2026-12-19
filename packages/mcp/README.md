# FreeUI MCP

Give a coding agent access to the same React components, backgrounds and footers as the FreeUI CLI. Its three tools work from the installed catalog and run locally.

| Tool | What it does |
| --- | --- |
| `search_components` | Find components by words, category or slug. Omit `query` to list the catalog. |
| `get_component` | Get a description, the complete file list and the CLI install command for a slug. |
| `read_source` | Read a bundled text file. Pass the returned `nextOffset` to continue until it is `null`. |

Once you have a slug, run `npx addfmb freeui-cli add <slug>` in your project to copy the component with its fonts, images, other assets and license notices.

For a project install, run `npx addfmb freeui-mcp`.

## Connect over stdio

Run `npm install -g freeui-mcp` once with Node.js 22 or later. In a client that reads an `mcpServers` configuration, add this entry. The client starts the FreeUI MCP package and manages its lifetime.

```json
{
  "mcpServers": {
    "freeui": {
      "command": "freeui-mcp",
      "args": []
    }
  }
}
```

Try asking your agent to find an animated background, list its files, and explain how its animation works. [Setup for Claude Code, Codex, and Gemini CLI](https://freeui.frommybalcony.com/guides/cli-mcp/)

## Connect over local HTTP

Start the server and keep this terminal open.

```sh
freeui-mcp --http
```

Choose Streamable HTTP in a client on the same computer and enter `http://127.0.0.1:4340/mcp`. The server binds to loopback. To select a different port, pass it after `--http` and update the client URL to match.

## Develop from a checkout

From the FreeUI repository root with Node.js 24 or later, run

```sh
npm ci
npm run build:catalog
npm exec --offline -- freeui-mcp --http
```

For stdio, set the executable to `node` and pass the absolute path to `packages/mcp/bin/freeui-mcp.mjs` as its argument. Rebuild the catalog after changing a component.
