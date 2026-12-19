import { reactCatalog } from "./examples/react-catalog";
import { nativeCatalog } from "./examples/native-catalog";
export { reactCatalog, collectionControls, type ReactEntry, type ReactSlug } from "./examples/react-catalog";

export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const tabIcon = base + "/mark.svg?v=bolt";
export const wordmark = base + "/wordmark.svg?v=bolt-reeui";
// The first finish is the default on the storefront and in the component catalog.
export const shutterFinishes = {
  Halftone: base + "/shutter-halftone.svg?v=fine",
  Oracle: base + "/shutter-enamel.svg",
};
export const repo = "https://github.com/kaushal07wick/freeui";
export const releaseArtwork = "https://raw.githubusercontent.com/kaushal07wick/freeui/v0.3.0/apps/docs/public/";
export const install = "npm install @kaushal1234/freeui";
export const cli = "@kaushal1234/freeui-cli";
// The published CLI bundles a snapshot of the catalog.
export const inPublishedCli = (slug: string) => slug !== "particle-horse";
export const registryUrl = (slug: string) => `https://freeui.frommybalcony.com/r/${slug}.json`;
export const coffeeUrl = import.meta.env.PUBLIC_BUY_ME_A_COFFEE_URL || "https://buymeacoffee.com/kaushalc64h";
export const catalog = [...reactCatalog, ...nativeCatalog] as const;
export type Slug = typeof catalog[number]["slug"];

export const marks = nativeCatalog.filter(item => item.category === "Marks");
export const markGallery = {
  slug: "marks", name: "Marks", category: "Marks",
  description: `Explore ${marks.length} animated Ghostboard marks in ASCII, block, and Braille.`,
  keywords: ["Ghostboard", "ASCII", "glyphs", "Braille"],
} as const;
export const browseCatalog = [...catalog.filter(item => item.category !== "Marks"), markGallery];
export type BrowseSlug = Slug | typeof markGallery.slug;

export const catalogSections = ["Components", "Backgrounds", "Footers"] as const;
export type CatalogSection = typeof catalogSections[number];

export function sectionFor(category: string): CatalogSection {
  return category === "Backgrounds" || category === "Footers" ? category : "Components";
}

export function inCatalogSection(item: { category: string; slug: string }, section: CatalogSection) {
  return sectionFor(item.category) === section || (section === "Footers" && item.slug === "sand-footer");
}

export function browseHref(item: { category: string; slug: string }) {
  if (item.category === "Marks" && item.slug !== markGallery.slug) return base + "/components/marks/#" + item.slug;
  return base + "/components/" + item.slug + "/";
}
