# @kaushal1234/freeui

```sh
npm install @kaushal1234/freeui
```

ShopShutter is a rolling shutter component for React 19 with TypeScript types and standalone styles. Import `@kaushal1234/freeui/styles.css` once.

```tsx
import { ShopShutter } from "@kaushal1234/freeui";
import "@kaushal1234/freeui/styles.css";

export default function Gallery() {
  return <ShopShutter label="Open gallery">Welcome to the gallery.</ShopShutter>;
}
```

Installation, source files, and the local documentation site are available in the [FreeUI repository](https://github.com/kaushal07wick/freeui). MIT licensed.

This package includes the complete source catalog. Run `npm exec -- freeui list` to browse it, then `npm exec -- freeui add liquid-glass-sidebar` to copy a component. For a one-off install, use `npx @kaushal1234/freeui-cli@latest add liquid-glass-sidebar`. [FreeUI CLI](https://www.npmjs.com/package/@kaushal1234/freeui-cli)
