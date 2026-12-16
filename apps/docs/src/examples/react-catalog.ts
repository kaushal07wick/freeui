export const collectionControls = "collections/network-overview/controls";
export const reactCatalog = [
  { slug: "assistant-orb", name: "Assistant orb", symbol: "AssistantOrb", category: "Feedback", keywords: ["Gojo", "companion", "emotion", "face", "gaze"], description: "Gojo follows your pointer. Hover to greet it, click to cycle reactions, or choose one of its six expressions." },
  { slug: "connection-badge", name: "Connection badge", symbol: "ConnectionBadge", category: "Feedback", sourceDir: collectionControls, description: "Six connection states with labeled seals and a compact icon-only option." },
  { slug: "recessed-inset", name: "Recessed inset", symbol: "RecessedInset", category: "Controls", sourceDir: collectionControls, description: "A full-height Control sidebar with recessed hover and press states. Collapse it at the edge or open More to switch themes." },
  { slug: "shop-shutter", name: "Shop shutter", symbol: "ShopShutter", category: "Layout", description: "A steel rolling shutter you can lift by its handle to reveal content." },
] as const;
export type ReactEntry = typeof reactCatalog[number];
export type ReactSlug = ReactEntry["slug"];
