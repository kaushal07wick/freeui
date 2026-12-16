# Connection controls

Two independent React components. Each component imports its own stylesheet and uses the surrounding font and color scheme. They work without application context, fixtures, or network calls.

```tsx
import { ConnectionBadge, RecessedInset } from "./controls";

<ConnectionBadge state="online" />
<RecessedInset onClick={onRefresh}>Refresh</RecessedInset>
```

**ConnectionBadge** supports `online`, `live`, `offline`, `degraded`, `pending`, and `unknown`. The label and seal distinguish each status. Use `compact` for the icon-only appearance while retaining accessible text. Override the text with `label`. The Phosphor seal glyphs are distributed under the included MIT license.

**RecessedInset** is a native button. It sits flat at rest and gains an inset on hover, keyboard focus, or press. Supply `aria-pressed` for a toggle or `aria-current="page"` for a current item. Disabled buttons remain flat.

From this folder, run `npm exec -- vite --host 127.0.0.1` to try both components in isolation.
