const sections = [
  { slug: "editorial-masthead", name: "Editorial masthead", category: "Layout", keywords: ["header", "navigation", "film index"], description: "A film masthead with a wordmark, franchise links, and a compact mobile layout.", scripted: false },
  { slug: "split-cover-hero", name: "Split cover hero", category: "Layout", keywords: ["landing", "halftone", "spring", "hand"], description: "An oversized headline sits beside a halftone hand that catches a falling Mac mini. Replay the catch or move the pointer to tilt it.", scripted: true },
  { slug: "screening-marquee", name: "Screening marquee", category: "Layout", keywords: ["ticker", "scrolling", "film lineup"], description: "A continuous screening lineup with slash dividers and a pause control.", scripted: false },
  { slug: "glass-feature-grid", name: "Glass feature grid", category: "Cards", keywords: ["frosted", "waves", "features"], description: "Four translucent crew cards lift over a field of moving blue waves.", scripted: false },
  { slug: "floating-spec-sheet", name: "Floating spec sheet", category: "Layout", keywords: ["product", "hardware", "specifications", "ridgeline"], description: "A floating archive player sits opposite a spec sheet. Open the screening notes for more detail.", scripted: false },
  { slug: "mosaic-steps", name: "Mosaic steps", category: "Layout", keywords: ["process", "tiles", "One Piece"], description: "Three numbered stops on the Grand Line sit against a wall of softly pulsing tiles.", scripted: false },
  { slug: "glass-ticket-cta", name: "Glass ticket CTA", category: "Layout", keywords: ["call to action", "ticket", "screening pass"], description: "A glass ticket floats over cobalt arcs. Open the pass to view the screening details.", scripted: false },
  { slug: "editorial-directory-footer", name: "Editorial directory footer", category: "Footers", keywords: ["sitemap", "directory", "film links"], description: "A four-column film directory with franchise links and a return-to-top control.", scripted: false },
] as const;

export const editorialSections = sections.map(section => ({ ...section, variants: { Default: "index.html" } } as const));
