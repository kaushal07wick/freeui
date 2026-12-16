# FreeUI

FreeUI is an open-source library of tactile, interactive components for the web. Lift a rolling shop shutter, flip through an album of stamps, or put a record on a turntable. Every demo opens alongside the source you can copy into your own project.

[Open the storefront](https://freeui.frommybalcony.com/) · [Browse components](https://freeui.frommybalcony.com/components/) · [Installation guide](https://freeui.frommybalcony.com/guides/installation/)

| [Liquid glass sidebar](https://freeui.frommybalcony.com/components/liquid-glass-sidebar/) | [Project stamps](https://freeui.frommybalcony.com/components/project-stamps/) | [Turntable](https://freeui.frommybalcony.com/components/turntable/) |
| --- | --- | --- |
| [![A translucent sidebar over a river print](apps/docs/public/previews/liquid-glass-sidebar.webp)](https://freeui.frommybalcony.com/components/liquid-glass-sidebar/) | [![An album of seven illustrated stamps](apps/docs/public/previews/project-stamps.webp)](https://freeui.frommybalcony.com/components/project-stamps/) | [![A record player with a speed selector and volume dial](apps/docs/public/previews/turntable.webp)](https://freeui.frommybalcony.com/components/turntable/) |

## Use a component

Find a component in the catalog, try it in **Preview**, then open **Code**.

| Action | What you get |
| --- | --- |
| **Copy component** | A standalone HTML document including its CSS, JavaScript, and assets, or a React `App.tsx` with the selected example and styles. |
| **Copy file** | The source file currently on screen. |
| **Download ZIP** | Every variant of a standalone component, its assets, and license notices. Open `index.html` locally to try it offline. |

## Find and add components with npx

The [FreeUI CLI](https://www.npmjs.com/package/@kaushal1234/freeui-cli) includes the catalog's React and standalone source files. Use Node.js 22 or later.

```sh
npx @kaushal1234/freeui-cli@latest list
npx @kaushal1234/freeui-cli@latest list charts
npx @kaushal1234/freeui-cli@latest add liquid-glass-sidebar
```

The last command creates `./liquid-glass-sidebar/` with the demo, styles, scripts, assets, and license notices. Each component's **Install** menu copies its own command. Installing `@kaushal1234/freeui` also includes this CLI and the full offline catalog. In that project, run `npm exec -- freeui list` or `npm exec -- freeui add <slug>`.

## Use the React package

Install the [FreeUI React package](https://www.npmjs.com/package/@kaushal1234/freeui) in a React 19 project and import its stylesheet once.

```sh
npm install @kaushal1234/freeui
```

```tsx
import { ShopShutter } from "@kaushal1234/freeui";
import "@kaushal1234/freeui/styles.css";

export default function Gallery() {
  return <ShopShutter label="Open gallery">Welcome to the gallery.</ShopShutter>;
}
```

Individual components are also available as [TSX and CSS](packages/react/src/components). The [connection badge and recessed inset](collections/network-overview/controls) ship as copyable source.

## Run locally

Use Node.js 24 or later. From the repository root, run

```sh
npm ci
npm run dev
```

Open the address Astro prints. The shutter entrance is at `/freeui/` and the catalog is at `/freeui/components/`. The production site runs at the root of the custom domain. GitHub Actions builds, tests, and publishes `apps/docs/dist/` from `main`. The optional coffee link reads `PUBLIC_BUY_ME_A_COFFEE_URL` at build time.

## Contribute

Start with the [contributing guide](CONTRIBUTING.md) for local checks and how to add a component. The [React package](packages/react), [standalone examples](apps/docs/public/lab), [catalog](apps/docs), and [browser tests](tests) live in this repository.

FreeUI is [MIT licensed](LICENSE). Keep the license notices bundled with redistributed code and assets. The six Dots & Dials widgets are independent implementations inspired by [Tactile Widgets](https://uberdesigner.ai/t/tactile-widgets/dots).
