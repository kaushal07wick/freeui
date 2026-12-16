export const collectionControls = "collections/network-overview/controls";
export const reactCatalog = [
  { slug: "connection-badge", name: "Connection badge", symbol: "ConnectionBadge", category: "Feedback", sourceDir: collectionControls, description: "Six connection states with labeled seals and a compact icon-only option." },
  { slug: "recessed-inset", name: "Recessed inset", symbol: "RecessedInset", category: "Controls", sourceDir: collectionControls, description: "Recessed buttons for switching views, saving a dashboard snapshot, and resetting its controls." },
  { slug: "shop-shutter", name: "Shop shutter", symbol: "ShopShutter", category: "Layout", description: "A steel rolling shutter you can lift by its handle to reveal content." },
] as const;
export type ReactEntry = typeof reactCatalog[number];
export type ReactSlug = ReactEntry["slug"];
