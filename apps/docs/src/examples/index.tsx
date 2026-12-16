import BadgeExample from "./controls/connection-badge";
import InsetExample from "./controls/recessed-inset";
import type { ReactElement } from "react";
import { AssistantOrb, ShopShutter } from "@kaushal1234/freeui";
import { shutterFinishes, wordmark, type ReactSlug } from "../site";

type Example = ReactElement<Record<string, string | number | boolean>>;
type Reference = {
  variants: Record<string, Example>;
  replayControl?: string;
};

export const references: Record<ReactSlug, Reference> = {
  "assistant-orb": {
    variants: {
      Happy: <AssistantOrb />,
      Giggling: <AssistantOrb emotion="giggling" />,
      Laughing: <AssistantOrb emotion="laughing" />,
      Sad: <AssistantOrb emotion="sad" />,
      Crying: <AssistantOrb status="unavailable" />,
      Thinking: <AssistantOrb status="loading" />,
    },
  },
  "connection-badge": { variants: { Default: <BadgeExample /> } },
  "recessed-inset": { variants: { Default: <InsetExample /> } },
  "shop-shutter": {
    replayControl: ".fu-shop-pull",
    variants: {
      ...Object.fromEntries(Object.entries(shutterFinishes).map(([name, texture]) => [
        name, <ShopShutter label="Lift shutter" sign={wordmark} texture={texture}>The shop is open.</ShopShutter>,
      ])),
      Gallery: <ShopShutter label="Open gallery">Welcome to the gallery.</ShopShutter>,
    },
  },
};
