const designs = [
  ["silver-screen", "Silver screen", "A film directory with a silver screen and illuminated lettering."],
  ["charged-bars", "Charged bars", "Seven charged bars spark beneath the film directory."],
  ["animated-directory", "Animated directory", "An animated reel and large type frame a film directory."],
  ["folder-index", "Folder index", "A film archive arranged as folders with a large closing wordmark."],
  ["marquee-reveal", "Marquee reveal", "A scrolling film marquee reveals the directory below."],
  ["illuminated-wordmark", "Illuminated wordmark", "Move the pointer across a wordmark to light up its letters."],
  ["blue-timeline", "Blue timeline", "A blue editorial timeline pairs film milestones with archive artwork."],
  ["orange-grid", "Orange grid", "An orange print grid frames the credits. Toggle the grid to see the layout beneath."],
  ["night-horizon", "Night horizon", "A dark horizon closes the page with film credits and a luminous wordmark."],
  ["line-study", "Line study", "Fine rules and oversized lettering form a film index."],
  ["sand-footer", "Sand footer", "Sweep the sand to scatter grains across a landscape that follows the light or dark theme."],
] as const;

export const cinemaFooters = designs.map(([slug, name, description]) => ({
  slug, name, description, category: slug === "sand-footer" ? "Backgrounds" : "Footers",
  keywords: slug === "sand-footer" ? ["cinema", "footers", "animated background", "terrain", "sand"] : ["cinema", "footer", "film"],
  scripted: true, variants: { Default: "index.html" },
} as const));
