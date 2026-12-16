const designs = [
  ["silver-screen", "Silver screen", "Screening links sit above a halftone light beam and an interactive wordmark."],
  ["charged-bars", "Charged bars", "Seven blue bars spark beneath a short lineup of late-night films."],
  ["animated-directory", "Animated directory", "An animated reel and large type frame a film directory."],
  ["folder-index", "Folder index", "A film archive arranged as folders with a large closing wordmark."],
  ["marquee-reveal", "Marquee reveal", "A scrolling film marquee reveals the directory below."],
  ["illuminated-wordmark", "Illuminated wordmark", "Sweep across the wordmark or press it to illuminate its letters."],
  ["blue-timeline", "Blue timeline", "Browse illustrated film and anime cards on a cobalt timeline."],
  ["orange-grid", "Orange grid", "An orange print grid frames the credits. Toggle the grid to see the layout beneath."],
  ["night-horizon", "Night horizon", "A dark horizon closes the page with film credits and a luminous wordmark."],
  ["line-study", "Line study", "Fine rules and oversized lettering form a film index."],
  ["sand-footer", "Sand footer", "Film links sit over an interactive sandscape. Sweep the terrain to scatter grains in light or dark mode."],
] as const;

export const cinemaFooters = designs.map(([slug, name, description]) => ({
  slug, name, description, category: slug === "sand-footer" ? "Backgrounds" : "Footers",
  keywords: slug === "sand-footer" ? ["cinema", "footers", "animated background", "terrain", "sand"] : ["cinema", "footer", "film"],
  scripted: true, variants: { Default: "index.html" },
} as const));
