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

Use `AssistantOrb` for the Control dashboard face. Its `status` prop accepts `healthy`, `attention`, `unavailable`, or `loading`. Loading holds the thinking expression while a request is pending.

```tsx
import { AssistantOrb } from "@kaushal1234/freeui";
import "@kaushal1234/freeui/styles.css";

<AssistantOrb status={pending ? "loading" : "healthy"} />
```

Set `emotion` to `happy`, `giggling`, `laughing`, `sad`, `crying`, or `thinking` to choose the expression it returns to after pointer or keyboard interactions.

Installation, source files, and the local documentation site are available in the [FreeUI repository](https://github.com/kaushal07wick/freeui). MIT licensed.

This package includes the complete source catalog. Run `npm exec -- freeui list` to browse it, then `npm exec -- freeui add cobalt-glass-sign-in` to copy a component. For a one-off install, use `npx @kaushal1234/freeui-cli@latest add cobalt-glass-sign-in`. [FreeUI CLI](https://www.npmjs.com/package/@kaushal1234/freeui-cli)
