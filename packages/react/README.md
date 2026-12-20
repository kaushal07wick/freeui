# FreeUI for React

Run `npx addfmb freeui` in a React 19 app to install the library and start the CLI. For a global CLI alone, use `npm install -g freeui-cli`. To install the library directly, run the command below and import the stylesheet once. All nine named exports include TypeScript types.

```sh
npm install @kaushal1234/freeui
```

```tsx
import { AssistantOrb, Folders, KoiPond, SandFooter, ShopShutter } from "@kaushal1234/freeui";
import "@kaushal1234/freeui/styles.css";

export default function Gallery() {
  return (
    <>
      <ShopShutter label="Open gallery">Welcome to the gallery.</ShopShutter>
      <KoiPond look="ink" style={{ height: 320 }} />
      <Folders variant="material-texture" label="Studio reels"
        description="Monday's recordings" files={["intro.mov", "closing.wav"]} />
      <AssistantOrb status="healthy" />
      <SandFooter theme="system">
        <a href="/about">About</a>
        <a href="/credits">Credits</a>
      </SandFooter>
    </>
  );
}
```

| Component | How to use it |
| --- | --- |
| `ConfidentialFolder` | Hover or focus the cover and activate it to unfold the enclosed note. Activate again to close. |
| `DynamicInfo` | Place the profile at the top center of a clipped header so its shoulders meet the edge. Set `name`, `info`, `image`, and `available` to customize it. |
| `IOKnob` | Set a switch `label`, an optional `defaultOn`, and `onToggle(on)` to receive state changes. |
| `SocialLinksButton` | Pass contact destinations such as `emailLink="mailto:hello@example.com"` and `xLink`. Choose the Dark, Light, or Rainbow variant. |
| `KoiPond` | Choose `natural`, `ink`, or `violet` with `look`. Supply a same-origin or CORS-enabled image URL as `backdrop`. Double-tap or press Enter on the focused pond to feed the fish. For a decorative background, set `interactive={false}`. Reduced motion uses a still image. |
| `Folders` | Pick `glass`, `tech-mono-straight`, `tech-mono-folder`, or `material-texture` with `variant`. The glass button toggles with Enter or Space. The other styles show `label`, `description`, an optional `size`, and the first three filenames on hover or focus. |
| `SandFooter` | Pass your footer links as children. Choose `system`, `light`, or `dark` with `theme`. Rake with the pointer or focus the rake button and use the arrow keys. The artwork stays visible when reduced motion is enabled or WebGL is unavailable. |
| `ShopShutter` | Put the content to reveal inside the shutter and give the handle a descriptive `label`. Use `onOpen` to react when the shutter opens. |
| `AssistantOrb` | Set `status` to `healthy`, `attention`, `unavailable`, or `loading`. Use `emotion` to choose `happy`, `giggling`, `laughing`, `sad`, `crying`, or `thinking`. |

Artwork, renderers, and third-party license notices ship with the package. The koi engine loads when an animated pond mounts. The package includes the FreeUI CLI. Run `npm exec -- freeui list` for the full source catalog, including standalone HTML components.

[Live catalog](https://freeui.frommybalcony.com/components/) · [Installation](https://freeui.frommybalcony.com/guides/installation/) · [GitHub](https://github.com/kaushal07wick/freeui)
