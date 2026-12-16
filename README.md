# <img src="apps/docs/public/wordmark.svg#brand" width="144" height="40" alt="FreeUI">

FreeUI is a collection of React 19 and standalone web components. Try a component in the catalog, choose a variant, and open its Code tab to copy the source. Standalone components also have an offline ZIP with their assets.

## Install the React components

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

## React components

| Controls | Feedback | Layout |
| --- | --- | --- |
| RockerSwitch | LevelMeter | ShopShutter |

The [Connection badge and Recessed inset controls](collections/network-overview/controls) are available as copyable React source in the catalog.

## Standalone components

The [standalone collection](apps/docs/public/lab) includes Folders, nine Aviation stamps, and six interactive widgets (Turntable, Departures board, Rain window, Tea timer, Receipt printer, and VU recorder). The [Folders gallery](apps/docs/public/lab/folders) shows Glass, Original, Folded pocket, and Clean together. The [stamp album](apps/docs/public/lab/aviation-stamps) opens with all nine prints. The Code tab includes each design’s standalone file.

The Charts section has eleven standalone charts, from the [payments funnel](apps/docs/public/lab/payments-funnel) to the [portfolio range chart](apps/docs/public/lab/portfolio-range). Each has its own preview, source, and integration prompt. [User chip](apps/docs/public/lab/user-chip) includes account details, notifications, and a light/dark switch. The [activity skyline](apps/docs/public/lab/activity-skyline) renders a year of dated file activity in 3D. The [upload HUD](apps/docs/public/lab/upload-hud) animates byte progress and server confirmation. All standalone downloads run offline.

In the Code tab, **Copy component** copies the selected standalone design as a single HTML document with its styles, scripts, images, fonts, and license notices. For React it copies a complete `App.tsx` with the selected example and its styles. Choosing a React component's HTML example copies standalone HTML instead. **Copy file** copies just the file on screen. **Download ZIP** includes every standalone variant and its original assets.

[Paper textures](apps/docs/public/lab/paper-textures) includes six surfaces for printed film programs. [Sand footer](apps/docs/public/lab/sand-footer) includes the interactive day and night terrain. [Pixel story card](apps/docs/public/lab/pixel-story-card) includes five animated cinema scenes. [Project stamps](apps/docs/public/lab/project-stamps) includes all seven illustrated film covers with their scene notes.

[Device blueprint](apps/docs/public/lab/device-blueprint) is an interactive exploded drawing of a portable cassette player.

[Glyph scramble links](apps/docs/public/lab/glyph-scramble-footer) provides shimmering text and links that unscramble on hover or keyboard focus.

[Cursor robot](apps/docs/public/lab/cursor-robot) uses a bundled pointer-tracking Spline scene. Its head follows the pointer or arrow keys. Reduced-motion visitors see a still from the same scene.

[Liquid glass sidebar](apps/docs/public/lab/liquid-glass-sidebar) opens a translucent film library. [Cobalt glass sign-in](apps/docs/public/lab/cobalt-glass-sign-in) includes pointer-reactive cobalt artwork for a Cybertron screening room and a local demo form. The [cinema footer collection](apps/docs/public/lab/cinema-footers) includes 27 film-archive footer layouts.

The six tactile widgets come from the Dots & Dials study, an independent implementation inspired by [Tactile Widgets](https://uberdesigner.ai/t/tactile-widgets/dots).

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
