# <img src="apps/docs/public/wordmark.svg#brand" width="144" height="40" alt="FreeUI">

FreeUI is an MIT-licensed collection of React 19 components. Try a component in the interactive catalog, choose a variant, and copy the matching usage example. Each component also ships as an independent TSX file and stylesheet.

## Install

In a React 19 project with CSS imports, install the versioned GitHub release.

```sh
npm install https://github.com/kaushal07wick/freeui/releases/download/v0.2.0/freeui-0.2.0.tgz
```

```tsx
import { RockerSwitch } from "@kaushal07wick/freeui";
import "@kaushal07wick/freeui/styles.css";

export default function Notifications() {
  return <RockerSwitch label="Notifications" defaultChecked />;
}
```

For individual components, copy the matching TSX and CSS files from [the source directory](packages/react/src/components). Import that stylesheet in your application and import the component from the local TSX file. Keep the [MIT notice](LICENSE) with redistributed copies.

## Components

| Controls | Feedback | Layout |
| --- | --- | --- |
| RockerSwitch | LevelMeter | ShopShutter |

## Run the catalog

Use Node.js 24 or later.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro at `/freeui/`. Activate **Show components** or drag the handle upward to lift the shutter. Visit `/freeui/components/` to enter the catalog directly. Find a component by name with fuzzy search in the sidebar. In **Preview**, try an example or replay its animation. In **Code**, copy the React source, stylesheet, or selected usage example. Rocker switch and Level meter also include standalone HTML examples. The documentation site builds to `apps/docs/dist/`. Set `SITE_URL` and `BASE_PATH` when building for a different hostname or path.

Set `PUBLIC_BUY_ME_A_COFFEE_URL` to your creator profile URL when you’re ready to enable the coffee button.

## Repository

| Directory | Contents |
| --- | --- |
| [packages/react](packages/react) | Components, styles, types, and package exports |
| [apps/docs](apps/docs) | Static Astro site with interactive React previews |
| [tests](tests) | Package contract and Firefox browser tests |
| [.github/workflows](.github/workflows) | Pull request and branch checks |

See [Contributing](CONTRIBUTING.md) to run checks or add a component. FreeUI is available under the [MIT license](LICENSE).
