import type { HTMLAttributes, RefAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "freeui-footer-gallery": HTMLAttributes<HTMLElement> & RefAttributes<HTMLElement>;
      "freeui-picker": HTMLAttributes<HTMLElement> & { class?: string };
      "freeui-popup": HTMLAttributes<HTMLElement> & { class?: string; "align-end"?: string };
    }
  }
}
