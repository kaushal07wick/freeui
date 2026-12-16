const single = { Default: "index.html" };

export const nativeCatalog = [
  { slug: "glass-folder", name: "Glass folder", category: "Cards", description: "A blue glass folder that tilts with your pointer and opens to reveal two paper sheets.", scripted: true, variants: single },
  { slug: "turntable", name: "Turntable", category: "Widgets", description: "Spin a dot-printed record, change its speed, and turn the volume dial.", scripted: true, variants: single },
  { slug: "departures-board", name: "Departures board", category: "Widgets", description: "A split-flap departure display with changing trains and platforms.", scripted: true, variants: single },
  { slug: "rain-window", name: "Rain window", category: "Widgets", description: "A weather window with moving raindrops and a switch to clear skies.", scripted: true, variants: single },
  { slug: "tea-timer", name: "Tea timer", category: "Widgets", description: "Turn the dial to set a steeping time, then start or pause the countdown.", scripted: true, variants: single },
  { slug: "receipt-printer", name: "Receipt printer", category: "Widgets", description: "Print and tear off an itemized paper receipt.", scripted: true, variants: single },
  { slug: "vu-recorder", name: "VU recorder", category: "Widgets", description: "A simulated playback deck with a moving VU needle, pause, and rewind.", scripted: true, variants: single },
  { slug: "aviation-stamps", name: "Aviation stamps", category: "Cards", description: "Three dithered aircraft prints in classic, experimental, and full-bleed editions.", scripted: false, variants: {
    "F-22 · Classic": "index.html", "SR-71 · Classic": "sr71-classic.html", "B-2 · Classic": "b2-classic.html",
    "F-22 · Experimental": "f22-experimental.html", "SR-71 · Experimental": "sr71-experimental.html", "B-2 · Experimental": "b2-experimental.html",
    "F-22 · Full bleed": "f22-full.html", "SR-71 · Full bleed": "sr71-full.html", "B-2 · Full bleed": "b2-full.html",
  } },
  { slug: "skynet-folders", name: "Skynet folder cards", category: "Cards", description: "Five folder styles with layered file previews that open on hover or keyboard focus.", scripted: false, variants: {
    "All folders": "index.html", Original: "original.html", "Folded pocket": "folded-pocket.html", Clean: "clean.html", "Clean white": "clean-white.html", "Clean hybrid": "clean-hybrid.html",
  } },
] as const;

export type NativeEntry = typeof nativeCatalog[number];
