# Contributing to FreeUI

Open an issue to discuss a new component or describe a bug. Include the component, browser, React version, and the smallest example that shows the issue. Pull requests for focused fixes are welcome.

## Development

Use Node.js 24 or later. Run `npm ci`, then `npm run dev`. Open the local address printed by Astro and visit `/freeui/`.

## Add a React component

1. Put the component and its matching stylesheet in `packages/react/src/components/`. Keep the pair usable when copied into a React app. Use native elements when they provide the required keyboard and form behavior.
2. Export the component and its props from `packages/react/src/index.ts`. Import the stylesheet in `packages/react/src/styles.css`.
3. Add catalog metadata in `apps/docs/src/site.ts` and preview variants in `apps/docs/src/examples/index.tsx`. The catalog, detail pages, and copyable files use these entries.
4. Cover any new interaction in `tests/`. Check the preview with a keyboard and at a narrow viewport.

## Add a standalone component

Place the default `index.html`, `style.css`, and any `script.js` or assets in `apps/docs/public/lab/<slug>/`. Use relative asset paths so the same files run locally after extraction. Register the variants in `apps/docs/src/examples/native-catalog.ts`, choose a sidebar icon, and add a catalog thumbnail to `apps/docs/public/previews/`. The preview, source tabs, and ZIP are built from those files.

## Checks

```sh
npm run typecheck
npm test
npm run build
npx playwright install firefox
npm run test:e2e
```

The browser tests serve the production build on loopback. CI runs the same checks. New source contributions use the project's MIT license.

## Publish the npm packages

Use Node.js 24 or later in a clean checkout. Each publication needs an unused version. Build and test the workspaces, then inspect the tarballs.

```sh
npm ci
npm test
npm pack --workspace @kaushal1234/freeui --dry-run
npm pack --workspace @kaushal1234/freeui-cli --dry-run
npm pack --workspace @kaushal1234/freeui-mcp --dry-run
```

Sign in to an npm account with publish rights for `@kaushal1234`. Both the React and MCP packages depend on the exact CLI version in their manifests. Publish that CLI version first and verify it is available before publishing the other two.

```sh
npm login
npm publish --workspace @kaushal1234/freeui-cli --access public
npm view @kaushal1234/freeui-cli dist-tags.latest
npm publish --workspace @kaushal1234/freeui --access public
npm publish --workspace @kaushal1234/freeui-mcp --access public
```

From outside the checkout, run `npm view @kaushal1234/freeui version`, `npx @kaushal1234/freeui-cli@latest list`, and `npx -y @kaushal1234/freeui-mcp@latest --help` to check the registry packages. The CLI builds its offline payload from the website catalog and source files.
