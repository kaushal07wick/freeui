import type { ReactElement } from "react";
import { Button, Checkbox, CopyButton, Disclosure, LevelMeter, RockerSwitch, ShopShutter, StatusBadge, StepSlider, TextField } from "@kaushal07wick/freeui";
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
  "copy-button": {
    variants: {
      Text: <CopyButton text="Hello from FreeUI" label="Copy text" />,
      Command: <CopyButton text="npm run dev" label="Copy command" />,
      Disabled: <CopyButton text="Hello from FreeUI" disabled />,
    },
    props: [["text", "string", "Required clipboard contents."], ["label", "string", 'Button text. Defaults to "Copy".'], ["disabled", "boolean", "Prevent copying."]],
    keyboard: "Press Enter or Space to copy. Clipboard access needs HTTPS or localhost. The button announces success or failure.",
  },
  "step-slider": {
    variants: {
      Tens: <StepSlider label="Volume" defaultValue={60} step={10} />,
      Units: <StepSlider label="Volume" defaultValue={25} step={1} />,
      Disabled: <StepSlider label="Volume" defaultValue={50} disabled />,
    },
    props: [["label", "string", "Required accessible name."], ["min / max", "number", "Native range limits. Default to 0 and 100."], ["step", "number | string", "Increment size. Defaults to 1."], ["defaultValue", "number | string", "Initial thumb position."]],
    keyboard: "Use the arrow keys to move one step. Home and End select the minimum and maximum.",
  },
  "status-badge": {
    variants: {
      Success: <StatusBadge tone="success">Connected</StatusBadge>,
      Warning: <StatusBadge tone="warning">Pending</StatusBadge>,
      Neutral: <StatusBadge>Idle</StatusBadge>,
    },
    props: [["tone", '"neutral" | "success" | "warning"', 'Defaults to "neutral".'], ["children", "ReactNode", "Visible status text."]],
    keyboard: "A badge is static text. Include the status in its label so its meaning also works without color.",
  },
  "text-field": {
    variants: {
      Empty: <TextField label="Project name" placeholder="Untitled project" />,
      Filled: <TextField label="Project name" defaultValue="FreeUI" />,
      Disabled: <TextField label="Project name" defaultValue="FreeUI" disabled />,
    },
    props: [["label", "string", "Required visible label, associated with the input."], ["defaultValue", "string", "Initial text."], ["placeholder", "string", "Hint shown while the input is empty."]],
    keyboard: "Tab to the input and type. Standard text selection, editing, and form submission work through the native input.",
  },
  button: {
    variants: {
      Solid: <Button>Save item</Button>,
      Outline: <Button variant="outline">Save item</Button>,
      Disabled: <Button disabled>Save item</Button>,
    },
    props: [["variant", '"solid" | "outline"', 'Defaults to "solid".'], ["type", '"button" | "submit" | "reset"', 'Defaults to "button".'], ["onClick", "MouseEventHandler", "Run an action when activated."]],
    keyboard: "Tab to the button and activate it with Enter or Space. Disabled buttons are skipped.",
  },
  checkbox: {
    variants: {
      Selected: <Checkbox label="Remember preference" defaultChecked />,
      Empty: <Checkbox label="Remember preference" />,
      Disabled: <Checkbox label="Remember preference" disabled />,
    },
    props: [["label", "string", "Required visible label."], ["defaultChecked", "boolean", "Initial selection. Defaults to false."], ["name / value", "native input props", "Include the checked value in a form."]],
    keyboard: "Tab to focus the checkbox. Space toggles the native checked state.",
  },
  disclosure: {
    variants: {
      Closed: <Disclosure summary="File details">Format: TypeScript</Disclosure>,
      Open: <Disclosure summary="File details" open>Format: TypeScript</Disclosure>,
    },
    props: [["summary", "ReactNode", "Required visible trigger."], ["children", "ReactNode", "Content revealed on expansion."], ["open", "boolean", "Show the details in their expanded state."]],
    keyboard: "Focus the summary with Tab. Press Enter or Space to expand or collapse the section.",
  },
};
