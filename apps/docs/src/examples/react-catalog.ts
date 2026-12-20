export const collectionControls = "collections/network-overview/controls";
export const reactCatalog = [
  { slug: "assistant-orb", name: "Assistant orb", symbol: "AssistantOrb", category: "Feedback", keywords: ["Gojo", "companion", "emotion", "face", "gaze"], description: "Gojo follows your pointer. Hover to greet it, click to cycle reactions, or choose one of its six expressions." },
  { slug: "connection-badge", name: "Connection badge", symbol: "ConnectionBadge", category: "Feedback", sourceDir: collectionControls, description: "Six connection states with labeled seals and a compact icon-only option." },
  { slug: "recessed-inset", name: "Recessed inset", symbol: "RecessedInset", category: "Controls", sourceDir: collectionControls, description: "A photo library sidebar with recessed hover and press states. Collapse it at the edge or open More to switch themes." },
  { slug: "shop-shutter", name: "Shop shutter", symbol: "ShopShutter", category: "Layout", description: "Scroll down, swipe up, or lift the handle to open a steel rolling shutter." },
  { slug: "confidential-folder", name: "Confidential folder", symbol: "ConfidentialFolder", runtime: "unframer@4.3.1", category: "Cards", keywords: ["dossier", "document", "folder", "reveal"], description: "Open a layered file folder to read the note tucked inside." },
  { slug: "dynamic-info", name: "Dynamic info", symbol: "DynamicInfo", runtime: "unframer@4.3.1", category: "Cards", keywords: ["profile", "availability", "clock", "contact"], description: "Expand a compact profile to see availability, local time, and contact details." },
  { slug: "io-knob", name: "I/O knob", symbol: "IOKnob", runtime: "unframer@4.3.1", category: "Controls", keywords: ["IOKnob", "toggle", "switch", "power"], description: "Flip a tactile power switch with a pointer or keyboard." },
  { slug: "social-links-button", name: "Social links button", symbol: "SocialLinksButton", runtime: "unframer@4.3.1", category: "Controls", keywords: ["contact", "social", "disclosure", "links"], description: "Expand a contact button to reveal a row of links." },
] as const;
export type ReactEntry = typeof reactCatalog[number];
export type ReactSlug = ReactEntry["slug"];
