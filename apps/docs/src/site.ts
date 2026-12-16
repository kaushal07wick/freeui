export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const tabIcon = base + "/mark.svg?v=bolt";
export const wordmark = base + "/wordmark.svg?v=bolt-reeui";
// The first finish is the default on the storefront and in the component catalog.
export const shutterFinishes = {
  Halftone: base + "/shutter-halftone.svg?v=fine",
  Oracle: base + "/shutter-enamel.svg",
};
export const repo = "https://github.com/kaushal07wick/freeui";
export const install = `npm install ${repo}/releases/download/v0.1.4/freeui-0.1.4.tgz`;
export const catalog = [
  { slug: "shop-shutter", name: "Shop shutter", symbol: "ShopShutter", category: "Layout", description: "A steel rolling shutter you can lift by its handle to reveal content." },
  { slug: "rocker-switch", name: "Rocker switch", symbol: "RockerSwitch", category: "Controls", description: "A two-position switch with a ridged thumb and a mechanical snap." },
  { slug: "level-meter", name: "Level meter", symbol: "LevelMeter", category: "Feedback", description: "A segmented readout for percentages, signal levels, and capacity." },
  { slug: "copy-button", name: "Copy button", symbol: "CopyButton", category: "Actions", description: "Copy text to the clipboard and confirm the result in place." },
  { slug: "step-slider", name: "Step slider", symbol: "StepSlider", category: "Controls", description: "A keyboard-adjustable range input with a graduated track." },
  { slug: "status-badge", name: "Status badge", symbol: "StatusBadge", category: "Feedback", description: "A compact status label with a colored indicator." },
  { slug: "text-field", name: "Text field", symbol: "TextField", category: "Controls", description: "A labeled text input for single-line form entries." },
  { slug: "button", name: "Button", symbol: "Button", category: "Actions", description: "A native action button with solid and outline finishes." },
  { slug: "checkbox", name: "Checkbox", symbol: "Checkbox", category: "Controls", description: "A labeled checkbox for preferences and multiple selections." },
  { slug: "disclosure", name: "Disclosure", symbol: "Disclosure", category: "Layout", description: "An expandable section for details that can stay tucked away." },
] as const;
export type Slug = typeof catalog[number]["slug"];
