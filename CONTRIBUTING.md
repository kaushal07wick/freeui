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

## Publish the React package

From the repository root, preview the public release. The workspace's `prepack` script builds the JavaScript and TypeScript declarations.

```sh
npm publish --workspace @kaushal07wick/freeui --access public --dry-run
```

For a release, sign in with an npm account that can publish under `@kaushal07wick` and complete the two-factor prompt. Each release needs a version that is available on the registry.

```sh
npm login
npm publish --workspace @kaushal07wick/freeui --access public
npm view @kaushal07wick/freeui version
```

After publication, users can install it with `npm install @kaushal07wick/freeui`. The package currently exports React components and CSS. To also support `npx`, ship an executable with a Node shebang, list it in the package's `bin` and `files` fields, and publish the version containing it. Then `npx @kaushal07wick/freeui@latest` can run that executable. [npm publishing guide](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/) · [npm executable resolution](https://docs.npmjs.com/cli/v11/commands/npm-exec/)
