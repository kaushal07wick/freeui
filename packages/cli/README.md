# FreeUI CLI

Search the [FreeUI catalog](https://freeui.frommybalcony.com/components/) and copy a component into your project. Requires Node.js 22 or later.

Run `npm install -g freeui-cli` once and use `freeui list` anywhere. For a project install, use the commands below.

```sh
npx addfmb freeui-cli list
npx addfmb freeui-cli search animated background
npx addfmb freeui-cli info koi-pond
npx addfmb freeui-cli add cobalt-glass-sign-in
```

The last command creates `./cobalt-glass-sign-in/`. Run a local static server in the folder to use the example. React entries include their TSX and CSS for use in a React 19 project. The installer refuses an existing destination. Source files, artwork, variants, and license notices come from the installed package and copy offline.

The first run adds the CLI as a dev dependency. You can then run `npm exec -- freeui list` or `npm exec -- freeui add shop-shutter`. The importable React package is [@kaushal1234/freeui](https://www.npmjs.com/package/@kaushal1234/freeui).

`search` accepts the same keywords as `list`. `info` prints JSON with the component description, category, installation command and complete file list. `add` copies assets and license notices alongside the source. For coding agents, the FreeUI MCP server exposes the same catalog over stdio or local HTTP. [Agent setup guide](https://freeui.frommybalcony.com/guides/cli-mcp/)

## Development commands

Run `npm ci` and `npm run build:catalog` from the FreeUI repository with Node.js 24 or later. Use `npm exec --offline -- freeui list` to check the catalog built from your checkout.
