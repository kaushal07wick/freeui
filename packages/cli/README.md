# FreeUI CLI

Search the [FreeUI catalog](https://freeui.frommybalcony.com/components/) and copy a component into your project. Requires Node.js 22 or later.

```sh
npx @kaushal1234/freeui-cli@latest list
npx @kaushal1234/freeui-cli@latest search animated background
npx @kaushal1234/freeui-cli@latest info koi-pond
npx @kaushal1234/freeui-cli@latest add cobalt-glass-sign-in
```

The last command creates `./cobalt-glass-sign-in/`. Run a local static server in the folder to use the example. React entries include their TSX and CSS for use in a React 19 project. The installer refuses an existing destination. Source files, artwork, variants, and license notices come from the installed package and copy offline.

To keep the installer in a project, use `npm install --save-dev @kaushal1234/freeui-cli`, then `npm exec -- freeui list` or `npm exec -- freeui add shop-shutter`. The importable React package is [@kaushal1234/freeui](https://www.npmjs.com/package/@kaushal1234/freeui).

`search` accepts the same keywords as `list`. `info` prints JSON with the component description, category, installation command and complete file list. `add` copies assets and license notices alongside the source. For coding agents, the FreeUI MCP server exposes the same catalog over stdio or local HTTP. [Agent setup guide](https://freeui.frommybalcony.com/guides/cli-mcp/)

## Development commands

Run `npm ci` and `npm run build:catalog` from the FreeUI repository with Node.js 24 or later. Use `npm exec --offline -- freeui list` to check the catalog built from your checkout.
