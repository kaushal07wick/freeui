import { nativeCatalog } from "./examples/native-catalog";

export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const tabIcon = base + "/mark.svg?v=bolt";
export const wordmark = base + "/wordmark.svg?v=bolt-reeui";
// The first finish is the default on the storefront and in the component catalog.
export const shutterFinishes = {
  Halftone: base + "/shutter-halftone.svg?v=fine",
  Oracle: base + "/shutter-enamel.svg",
};
export const repo = "https://github.com/kaushal07wick/freeui";
export const releaseArtwork = "https://raw.githubusercontent.com/kaushal07wick/freeui/v0.2.0/apps/docs/public/";
export const install = `npm install ${repo}/releases/download/v0.2.0/freeui-0.2.0.tgz`;
export const collectionControls = "collections/network-overview/controls";
export const reactCatalog = [
  { slug: "connection-badge", name: "Connection badge", symbol: "ConnectionBadge", category: "Feedback", sourceDir: collectionControls, description: "Six connection states with labeled seals and a compact icon-only option." },
  { slug: "recessed-inset", name: "Recessed inset", symbol: "RecessedInset", category: "Controls", sourceDir: collectionControls, description: "A flat button that settles into the surface on hover, focus, or press." },
  { slug: "shop-shutter", name: "Shop shutter", symbol: "ShopShutter", category: "Layout", description: "A steel rolling shutter you can lift by its handle to reveal content." },
  { slug: "rocker-switch", name: "Rocker switch", symbol: "RockerSwitch", category: "Controls", description: "A two-position switch with a ridged thumb and a mechanical snap." },
  { slug: "level-meter", name: "Level meter", symbol: "LevelMeter", category: "Feedback", description: "A segmented readout for percentages, signal levels, and capacity." },
] as const;
export type ReactEntry = typeof reactCatalog[number];
export type ReactSlug = ReactEntry["slug"];
export const catalog = [...reactCatalog, ...nativeCatalog] as const;
export type Slug = typeof catalog[number]["slug"];
