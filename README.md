<p align="center">
  <a href="https://freeui.frommybalcony.com/"><img src=".github/media/freeui-shutter.webp" width="100%" alt="FreeUI — open the blue shop shutter"></a>
</p>

<p align="center">
  <a href="https://freeui.frommybalcony.com/"><img alt="Live storefront" src="https://img.shields.io/badge/Storefront-Open-244eb8?style=flat-square"></a>
  <a href="https://www.npmjs.com/package/@kaushal1234/freeui"><img alt="FreeUI on npm" src="https://img.shields.io/npm/v/%40kaushal1234%2Ffreeui?style=flat-square&amp;label=npm&amp;logo=npm&amp;color=cb3837"></a>
  <a href="https://www.npmjs.com/package/@kaushal1234/freeui-cli"><img alt="Install with the FreeUI npx CLI" src="https://img.shields.io/npm/v/%40kaushal1234%2Ffreeui-cli?style=flat-square&amp;label=npx%20CLI&amp;color=335bb7"></a>
  <a href="https://www.npmjs.com/package/@kaushal1234/freeui-mcp"><img alt="FreeUI MCP on npm" src="https://img.shields.io/npm/v/%40kaushal1234%2Ffreeui-mcp?style=flat-square&amp;label=MCP&amp;color=455462"></a>
  <a href="https://github.com/kaushal07wick/freeui/actions/workflows/check.yml"><img alt="Build and browser checks" src="https://github.com/kaushal07wick/freeui/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/License-MIT-455462?style=flat-square"></a>
  <a href="https://buymeacoffee.com/kaushalc64h"><img alt="Buy Kaushal a coffee" src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=flat-square&amp;logo=buymeacoffee&amp;logoColor=242424"></a>
</p>

# FreeUI

A component library for interfaces you can play with. Lift a steel shutter, assemble a cassette player, or tear a receipt from a printer. Each component comes with a live preview and the source that runs it.

**[Browse the catalog](https://freeui.frommybalcony.com/components/)** · [Open freeui.frommybalcony.com](https://freeui.frommybalcony.com/) · [Installation guide](https://freeui.frommybalcony.com/guides/installation/)

## Try a component

| [Cursor robot](https://freeui.frommybalcony.com/components/cursor-robot/) | [Device blueprint](https://freeui.frommybalcony.com/components/device-blueprint/) |
| --- | --- |
| [![Chrome robot facing the pointer](apps/docs/public/previews/cursor-robot.webp)](https://freeui.frommybalcony.com/components/cursor-robot/) | [![Exploded drawing of a portable cassette player](apps/docs/public/previews/device-blueprint.webp)](https://freeui.frommybalcony.com/components/device-blueprint/) |
| Move the pointer or use the arrow keys to turn its head. The download includes the Spline scene. | Select a label to inspect a part, then assemble the layers into a cassette player. |

| [Activity skyline](https://freeui.frommybalcony.com/components/activity-skyline/) | [Receipt printer](https://freeui.frommybalcony.com/components/receipt-printer/) |
| --- | --- |
| [![A year of activity plotted as isometric towers](apps/docs/public/previews/activity-skyline.webp)](https://freeui.frommybalcony.com/components/activity-skyline/) | [![Printed cinema receipt emerging from a desktop printer](apps/docs/public/previews/receipt-printer.webp)](https://freeui.frommybalcony.com/components/receipt-printer/) |
| Explore a year of activity in 3D. Focus a tower to inspect the day behind it. | Print an itemized receipt, tear off the paper, and start another print. |

The catalog also includes the [Cobalt glass sign-in](https://freeui.frommybalcony.com/components/cobalt-glass-sign-in/), [interactive folders](https://freeui.frommybalcony.com/components/folders/), and the [Charged bars footer](https://freeui.frommybalcony.com/components/charged-bars/). Open **Code** to copy a complete example or download the standalone variants and their assets in a ZIP.

## Use FreeUI in your agent

Let your agent search the catalog, inspect a component’s files, and read its source. FreeUI MCP runs on your machine with Node.js 22 or later. Choose the command for your client.

```sh
# Claude Code
claude mcp add --transport stdio --scope user freeui -- npx -y @kaushal1234/freeui-mcp@latest

# Codex
codex mcp add freeui -- npx -y @kaushal1234/freeui-mcp@latest
```

Try “Find an animated background in FreeUI and give me the command to install it.” For a local client that uses Streamable HTTP, run `npx -y @kaushal1234/freeui-mcp@latest --http` and connect to `http://127.0.0.1:4340/mcp` on the same computer. [All client setup instructions](https://freeui.frommybalcony.com/guides/cli-mcp/) · [MCP tools and configuration](packages/mcp/README.md)

## Find and add components with npx

The [FreeUI CLI](https://www.npmjs.com/package/@kaushal1234/freeui-cli) includes the catalog's React and standalone source files. Use Node.js 22 or later.

```sh
npx @kaushal1234/freeui-cli@latest list
npx @kaushal1234/freeui-cli@latest list charts
npx @kaushal1234/freeui-cli@latest add cobalt-glass-sign-in
```

The last command creates `./cobalt-glass-sign-in/` with the demo, styles, scripts, assets, and license notices. Each component's **Install** menu copies its own command. Installing `@kaushal1234/freeui` also includes this CLI and the full offline catalog. In that project, run `npm exec -- freeui list` or `npm exec -- freeui add <slug>`.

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

Open the address Astro prints. The shutter entrance is at `/freeui/` and the catalog is at `/freeui/components/`. The production site runs at the root of the custom domain. GitHub Actions builds, tests, and publishes `apps/docs/dist/` from `main`.

## Contribute

Start with the [contributing guide](CONTRIBUTING.md) for local checks and how to add a component. The [React package](packages/react), [standalone examples](apps/docs/public/lab), [catalog](apps/docs), and [browser tests](tests) live in this repository.

FreeUI is [MIT licensed](LICENSE). Keep the license notices bundled with redistributed code and assets. The six Dots & Dials widgets are independent implementations inspired by [Tactile Widgets](https://uberdesigner.ai/t/tactile-widgets/dots).
