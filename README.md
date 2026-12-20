<p align="center">
  <a href="https://freeui.frommybalcony.com/"><img src=".github/media/freeui-shutter.webp" width="100%" alt="FreeUI — open the blue shop shutter"></a>
</p>

<h1 align="center">A shutter should roll. A receipt should tear.</h1>

<p align="center">
  Open-source React and HTML components for people who care how an interface moves.<br>
  Try the demo, take the source, and tune the details yourself.
</p>

<p align="center">
  <strong><a href="https://freeui.frommybalcony.com/components/">Browse components →</a></strong>
  &nbsp;·&nbsp; <a href="https://freeui.frommybalcony.com/guides/installation/">Installation</a>
  &nbsp;·&nbsp; <a href="https://freeui.frommybalcony.com/guides/cli-mcp/">CLI &amp; MCP</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@kaushal1234/freeui"><img alt="FreeUI on npm" src="https://img.shields.io/npm/v/%40kaushal1234%2Ffreeui?style=flat-square&amp;label=npm&amp;logo=npm&amp;color=cb3837"></a>
  <a href="https://www.npmjs.com/package/freeui-cli"><img alt="Install with the FreeUI npx CLI" src="https://img.shields.io/npm/v/freeui-cli?style=flat-square&amp;label=npx%20CLI&amp;color=335bb7"></a>
  <a href="https://www.npmjs.com/package/freeui-mcp"><img alt="FreeUI MCP on npm" src="https://img.shields.io/npm/v/freeui-mcp?style=flat-square&amp;label=MCP&amp;color=455462"></a>
  <a href="https://github.com/kaushal07wick/freeui/actions/workflows/check.yml"><img alt="Build and browser checks" src="https://github.com/kaushal07wick/freeui/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/License-MIT-455462?style=flat-square"></a>
</p>

## Quick start

Run `npx addfmb freeui` to install the React library and CLI in a React 19 project. For a global CLI, run `npm install -g freeui-cli` once and use `freeui list` in any folder.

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

Let your agent search the catalog, inspect a component’s files, and read its source. FreeUI MCP runs on your machine with Node.js 22 or later. Install the server with `npm install -g freeui-mcp`, then choose the command for your client.

```sh
# Claude Code
claude mcp add --transport stdio --scope user freeui -- freeui-mcp

# Codex
codex mcp add freeui -- freeui-mcp
```

Try “Find an animated background in FreeUI and give me the command to install it.” For a local client that uses Streamable HTTP, run `freeui-mcp --http` and connect to `http://127.0.0.1:4340/mcp` on the same computer. [All client setup instructions](https://freeui.frommybalcony.com/guides/cli-mcp/) · [MCP tools and configuration](packages/mcp/README.md)

For a plain-text catalog, use the [agent index](https://freeui.frommybalcony.com/llms.txt) or the [full component reference](https://freeui.frommybalcony.com/llms-full.txt).

## Find and add components with npx

The [FreeUI CLI](https://www.npmjs.com/package/freeui-cli) includes the catalog's React and standalone source files. Use Node.js 22 or later.

```sh
npx addfmb freeui-cli list
npx addfmb freeui-cli list charts
npx addfmb freeui-cli add cobalt-glass-sign-in
```

The last command creates `./cobalt-glass-sign-in/` with the demo, styles, scripts, assets, and license notices. Each component's **Install** menu copies its own command. Installing `@kaushal1234/freeui` also includes this CLI and the full offline catalog. In that project, run `npm exec -- freeui list` or `npm exec -- freeui add <slug>`.

For a shadcn project, copy the command from any component’s **Install → shadcn** menu. For example, this installs the standalone Koi pond, including its artwork and licenses, into `public/freeui/koi-pond/`.

```sh
npx shadcn@latest add https://freeui.frommybalcony.com/r/koi-pond.json
```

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

Version 0.6.0 adds `ConfidentialFolder`, `DynamicInfo`, `IOKnob`, and `SocialLinksButton` to the React package. [React APIs and examples](packages/react/README.md)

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

If a component made it into your project, you can [buy me a coffee](https://buymeacoffee.com/kaushalc64h).

FreeUI is [MIT licensed](LICENSE). Keep the license notices bundled with redistributed code and assets. The six Dots & Dials widgets are independent implementations inspired by [Tactile Widgets](https://uberdesigner.ai/t/tactile-widgets/dots).
