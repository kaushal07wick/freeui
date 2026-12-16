const images = [
  { slug: "peach-ember", name: "Peach Ember", description: "A smooth peach and orange gradient fades into warm near-black.", keywords: ["wallpaper", "gradient", "minimal", "orange"] },
  { slug: "amber-fluted-glass", name: "Amber Fluted Glass", description: "A diagonal highlight cuts through fine amber glass ribs.", keywords: ["wallpaper", "fract glass", "fluted glass", "orange"] },
  { slug: "teal-amber-lightscape", name: "Teal & Amber Lightscape", description: "A warm wave of light bends through teal and amber ridges.", keywords: ["wallpaper", "fract glass", "ribbed glass", "teal"] },
  { slug: "neon-corrugated-wave", name: "Neon Corrugated Wave", description: "Electric blue flows into pink along a corrugated glass wave.", keywords: ["wallpaper", "fract glass", "ribbed glass", "neon"] },
  { slug: "copper-ripple-glass", name: "Copper Ripple Glass", description: "Copper light ripples through vertical glass against black.", keywords: ["wallpaper", "fract glass", "fluted glass", "copper"] },
  { slug: "coral-prism-glass", name: "Coral Prism Glass", description: "Broad coral light breaks into red and violet vertical bands.", keywords: ["wallpaper", "fract glass", "fluted glass", "coral"] },
  { slug: "cobalt-prism-glass", name: "Cobalt Prism Glass", description: "A narrow gold reflection divides deep cobalt and ice-blue glass.", keywords: ["wallpaper", "fract glass", "fluted glass", "cobalt"] },
  { slug: "sage-ripple-glass", name: "Sage Ripple Glass", description: "Lime and sage shapes refract through gently wavy glass.", keywords: ["wallpaper", "fract glass", "rippled glass", "green"] },
] as const;

export const wallpapers = images.map(image => ({
  ...image, category: "Backgrounds", scripted: false, variants: { Default: "index.html" },
} as const));
