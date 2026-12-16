import BadgeExample from "./controls/connection-badge";
import InsetExample from "./controls/recessed-inset";
import type { ReactElement } from "react";
import { LevelMeter, RockerSwitch, ShopShutter } from "@kaushal07wick/freeui";
import { shutterFinishes, wordmark, type ReactSlug } from "../site";

type Example = ReactElement<Record<string, string | number | boolean>>;
type Reference = {
  variants: Record<string, Example>;
  replayControl?: string;
  html?: boolean;
};

export const references: Record<ReactSlug, Reference> = {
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
  "rocker-switch": {
    html: true,
    replayControl: '[role="switch"]',
    variants: {
      On: <RockerSwitch label="Power" defaultChecked />,
      Off: <RockerSwitch label="Power" />,
      Disabled: <RockerSwitch label="Power" disabled />,
    },
  },
  "level-meter": {
    html: true,
    variants: {
      Nominal: <LevelMeter label="Output" value={75} />,
      Low: <LevelMeter label="Output" value={20} />,
      Peak: <LevelMeter label="Output" value={100} />,
    },
  },
};
