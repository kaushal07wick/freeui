# Contributing to FreeUI

Open an issue to discuss a new component or describe a bug. Include the component, browser, React version, and the smallest example that shows the issue. Pull requests for focused fixes are welcome.

## Development

Use Node.js 24 or later. Run `npm ci`, then `npm run dev`. Open the local address printed by Astro and visit `/freeui/`.

## Add a component

1. Put the component and its matching stylesheet in `packages/react/src/components/`. Keep the pair usable when copied into a React app. Use native elements when they provide the required keyboard and form behavior.
2. Export the component and its props from `packages/react/src/index.ts`. Import the stylesheet in `packages/react/src/styles.css`.
3. Add catalog metadata in `apps/docs/src/site.ts` and examples, props, and keyboard behavior in `apps/docs/src/examples/index.tsx`. The catalog, detail pages, and copyable files use these entries.
4. Cover any new interaction in `tests/`. Check the preview with a keyboard and at a narrow viewport.

## Checks

```sh
npm run typecheck
npm test
npm run build
npx playwright install firefox
npm run test:e2e
```

The browser tests serve the production build on loopback. CI runs the same checks. New source contributions use the project's MIT license.
