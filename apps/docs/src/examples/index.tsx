import BadgeExample from "./controls/connection-badge";
import InsetExample from "./controls/recessed-inset";
import type { ReactElement } from "react";
import { AssistantOrb, ConfidentialFolder, DynamicInfo, IOKnob, ShopShutter, SocialLinksButton } from "@kaushal1234/freeui";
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
  "confidential-folder": { variants: { Default: <ConfidentialFolder /> } },
  "dynamic-info": { variants: { Default: <DynamicInfo /> } },
  "io-knob": { variants: { Default: <IOKnob /> } },
  "social-links-button": { variants: {
    Dark: <SocialLinksButton emailLink="mailto:hello@example.com" formLink="https://github.com/kaushal07wick/freeui/issues" xLink="https://x.com/ofcboogeyman" />,
    Light: <SocialLinksButton variant="Light" emailLink="mailto:hello@example.com" xLink="https://x.com/ofcboogeyman" />,
    Rainbow: <SocialLinksButton variant="Rainbow" emailLink="mailto:hello@example.com" xLink="https://x.com/ofcboogeyman" />,
  } },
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
