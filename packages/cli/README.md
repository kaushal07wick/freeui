# FreeUI CLI

Search the [FreeUI catalog](https://freeui.frommybalcony.com/components/) and copy a component into your project. Requires Node.js 22 or later.

```sh
npx @kaushal1234/freeui-cli@latest list
npx @kaushal1234/freeui-cli@latest list charts
npx @kaushal1234/freeui-cli@latest add liquid-glass-sidebar
```

The last command creates `./liquid-glass-sidebar/`. Run a local static server in the folder to use the example. React entries include their TSX and CSS for use in a React 19 project. The installer refuses an existing destination. Source files, artwork, variants, and license notices come from the installed package and copy offline.

To keep the installer in a project, use `npm install --save-dev @kaushal1234/freeui-cli`, then `npm exec -- freeui list` or `npm exec -- freeui add shop-shutter`. The importable React package is [@kaushal1234/freeui](https://www.npmjs.com/package/@kaushal1234/freeui).

## Development commands

Run `npm ci` and `npm run build:catalog` in the FreeUI repository with Node.js 24 or later. The workspace CLI uses the same bundled catalog as the MCP server.

```sh
npm exec --offline -- freeui search animated background
npm exec --offline -- freeui info koi-pond
npm exec --offline -- freeui add koi-pond
```

`search` accepts the same keywords as `list`. `info` prints JSON with the component description, category, installation command and complete file list. `add` copies assets and license notices alongside the source.
