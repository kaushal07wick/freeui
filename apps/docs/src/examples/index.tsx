import type { ReactElement } from "react";
import { LevelMeter, RockerSwitch, ShopShutter } from "@kaushal07wick/freeui";
import { shutterFinishes, wordmark, type Slug } from "../site";

type Example = ReactElement<Record<string, string | number | boolean>>;
type Reference = {
  variants: Record<string, Example>;
  props: [string, string, string][];
  keyboard: string;
  replayControl?: string;
};

export const references: Record<Slug, Reference> = {
  "shop-shutter": {
    replayControl: ".fu-shop-pull",
    variants: {
      ...Object.fromEntries(Object.entries(shutterFinishes).map(([name, texture]) => [
        name, <ShopShutter label="Lift shutter" sign={wordmark} texture={texture}>The shop is open.</ShopShutter>,
      ])),
      Gallery: <ShopShutter label="Open gallery">Welcome to the gallery.</ShopShutter>,
    },
    props: [["children", "ReactNode", "Content behind the shutter."], ["caption", "ReactNode", "Optional text displayed above the handle that moves with the shutter."], ["label", "string", "Text on the handle while closed."], ["sign", "string", "Optional artwork URL painted across the moving slats."], ["texture", "string", "Optional material image containing five stacked slats."], ["onOpen", "() => void", "Called when the shutter has finished rolling up."], ["className", "string", "Set the frame size or apply local styles."]],
    keyboard: "Focus the handle with Tab. Enter or Space opens and closes the shutter. Drag the handle vertically for direct control. Reduced motion skips the release animation.",
  },
  "rocker-switch": {
    replayControl: '[role="switch"]',
    variants: {
      On: <RockerSwitch label="Power" defaultChecked />,
      Off: <RockerSwitch label="Power" />,
      Disabled: <RockerSwitch label="Power" disabled />,
    },
    props: [["label", "string", "Required accessible name."], ["defaultChecked", "boolean", "Initial position. Defaults to off."], ["checked / onChange", "native input props", "Control the switch from application state."]],
    keyboard: "Tab to the switch and press Space to change its position.",
  },
  "level-meter": {
    variants: {
      Nominal: <LevelMeter label="Output" value={75} />,
      Low: <LevelMeter label="Output" value={20} />,
      Peak: <LevelMeter label="Output" value={100} />,
    },
    props: [["value", "number", "Required percentage. Values are limited to 0–100."], ["label", "string", "Required visible and accessible name."]],
    keyboard: "The meter is read-only. Assistive technology can read its label and current value.",
  },
};
