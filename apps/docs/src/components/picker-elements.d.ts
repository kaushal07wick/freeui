import type { HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "freeui-picker": HTMLAttributes<HTMLElement> & { class?: string };
      "freeui-popup": HTMLAttributes<HTMLElement> & { class?: string; "align-end"?: string };
    }
  }
}
