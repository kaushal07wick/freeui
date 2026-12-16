import { cinemaFooters } from "./cinema-footers.ts";
import { designCollections } from "./design-collections.ts";
import { editorialSections } from "./editorial-sections.ts";
import { wallpapers } from "./wallpapers.ts";

const single = { Default: "index.html" };

export const chartCatalog = [
  { slug: "activity-skyline", name: "Activity skyline", keywords: ["3D", "3D chart", "isometric chart"], description: "Inspect a year of film-archive activity as rising isometric towers, stacked by format and scaled by bytes." },
  { slug: "payments-funnel", name: "Payments funnel chart", navName: "Payments funnel", description: "Follow five stages of a Marvel screening reservation, pin a stage, and switch between counts and conversion percentages." },
  { slug: "retention-step", name: "Retention step chart", navName: "Retention step line", description: "Trace repeat screenings on a stepped line and move the marker to read each percentage." },
  { slug: "customer-dot-matrix", name: "Customer dot matrix", description: "Compare Jujutsu Kaisen attendance across days with a blue dot matrix and a peak-day marker." },
  { slug: "conversion-columns", name: "Conversion column chart", navName: "Conversion columns", description: "Compare Autobot audition stages with striped columns and switch reporting periods." },
  { slug: "product-segmented-bars", name: "Product segmented bar chart", navName: "Product bar segments", description: "Read five screening metrics on horizontal segmented bars and switch months." },
  { slug: "support-ticket-bubbles", name: "Support ticket bubble chart", navName: "Support bubbles", description: "Explore Autobot signals by status with linked bubbles and summary tiles." },
  { slug: "user-activity-columns", name: "User activity column chart", navName: "User activity columns", description: "Inspect monthly screening attendance by hovering a column or highlighting a user segment." },
  { slug: "task-progress-fill", name: "Task progress fill chart", navName: "Task progress fills", description: "Explore film editing tasks and completion percentages in three overlapping fill gauges." },
  { slug: "portfolio-range", name: "Portfolio range chart", navName: "Portfolio range", description: "Compare actual and projected Marvel ticket sales by dragging a date range or choosing a time period." },
] as const;

export const nativeCatalog = [
  ...designCollections,
  ...editorialSections,
  ...wallpapers,
  { slug: "fluted-glass-rectangle", name: "Fluted glass rectangle", category: "Widgets", keywords: ["3D", "slab", "reeded glass", "refraction", "WebGL"],
    description: "Lift a cobalt glass slab from a tiled floor. Move to turn it, hover to lift it, and click to spin it a quarter turn.", scripted: true, variants: single },
  { slug: "mac-mini-hand", name: "Mac mini hand", category: "Widgets", keywords: ["halftone", "spring", "landing", "parallax", "computer"],
    description: "A halftone hand rises to catch a Mac mini. Move the pointer to tilt it or replay the spring landing.", scripted: true, variants: single },
  ...chartCatalog.map(chart => ({ ...chart, category: "Charts", scripted: true, variants: single } as const)),
  { slug: "koi-pond", name: "Koi pond", category: "Backgrounds", keywords: ["animated background", "fish", "water", "Natural", "Ink", "Violet", "dither", "pond bed"],
    description: "Koi swim beneath rippling water. Switch between three looks and choose the image beneath the surface.", scripted: true, variants: single },
  { slug: "upload-hud", name: "Upload HUD", category: "Feedback", keywords: ["upload animation", "file", "progress", "gauge", "transfer"],
    description: "Follow a transfer with an orbiting indicator, segmented gauge, live throughput, and an approval state.", scripted: true, variants: single },
  { slug: "user-chip", name: "User chip", category: "Controls", keywords: ["account", "profile", "notifications"],
    description: "A recessed account chip with a notification bell, account details, and light and dark themes.", scripted: true, variants: single },
  { slug: "folders", name: "Folders", category: "Cards", keywords: ["Glass folder", "Film folders", "Tech Mono Straight", "Tech Mono Folder", "Material Texture"], description: "Four interactive folders with layered covers and file previews.", scripted: true, variants: {
    "All folders": "index.html", Glass: "glass.html", "Tech Mono Straight": "tech-mono-straight.html", "Tech Mono Folder": "tech-mono-folder.html", "Material Texture": "material-texture.html",
  } },
  { slug: "cursor-robot", name: "Cursor robot", category: "Widgets", keywords: ["Cybertron", "3D", "pointer follower", "mascot"],
    description: "A chrome robot turns its head and shoulders to follow your pointer.", scripted: true, variants: single },
  { slug: "turntable", name: "Turntable", category: "Widgets", description: "Spin a dot-printed record, change its speed, and turn the volume dial.", scripted: true, variants: single },
  { slug: "departures-board", name: "Departures board", category: "Widgets", description: "A dot-matrix departure board with rolling times, destinations, and platform numbers.", scripted: true, variants: single },
  { slug: "halftone-storm-cloud", name: "Halftone storm cloud", category: "Widgets", keywords: ["lightning", "storm", "dither", "hover", "touch"],
    description: "Draw lightning from a cobalt halftone cloud. Hover to build a storm or tap for a forked strike.", scripted: true, variants: single },
  { slug: "halftone-type-specimen", name: "Halftone type specimen", category: "Widgets", keywords: ["typography", "numbers", "font", "display type", "metrics"],
    description: "Try words, numbers and units at different sizes in dotted display type.", scripted: true, variants: single },
  { slug: "halftone-wordmark-footer", name: "Halftone wordmark footer", category: "Footers", keywords: ["footer", "halftone", "wordmark", "ripple", "directory"],
    description: "A cobalt directory footer with an oversized dotted wordmark that moves around the pointer and ripples on tap.", scripted: true, variants: single },
  { slug: "halftone-case-cards", name: "Halftone case cards", category: "Cards", keywords: ["editorial", "One Piece", "Jujutsu Kaisen", "Bumblebee", "halftone", "tilt", "3D"],
    description: "Three halftone-print portraits with serif headlines and a subtle pointer-driven tilt.", scripted: true, variants: single },
  { slug: "rain-window", name: "Rain window", category: "Widgets", description: "A weather window with moving raindrops and a switch to clear skies.", scripted: true, variants: single },
  { slug: "tea-timer", name: "Tea timer", category: "Widgets", description: "Turn the dial to set a steeping time, then start or pause the countdown.", scripted: true, variants: single },
  { slug: "receipt-printer", name: "Receipt printer", category: "Widgets", description: "Print and tear off an itemized paper receipt.", scripted: true, variants: single },
  { slug: "vu-recorder", name: "VU recorder", category: "Widgets", description: "A simulated playback deck with a moving VU needle, pause, and rewind.", scripted: true, variants: single },
  { slug: "split-flap-board", name: "Split-flap message board", category: "Widgets", keywords: ["Vestaboard", "flip board", "message wall", "mechanical letters", "Osmogrep"],
    description: "Write a message and watch it settle into six rows of mechanical letter tiles.", scripted: true, variants: single },
  { slug: "command-search", name: "Command search", category: "Controls", keywords: ["command palette", "search modal", "Control", "Skynet", "keyboard", "registry"],
    description: "Search a workspace in Control’s compact palette or inspect files in Skynet’s split view. Use the arrow keys to move and Enter to select.", scripted: true, switchable: true, variants: { Control: "index.html", Skynet: "skynet.html" } },
  { slug: "iris-buddy", name: "IRIS Buddy", category: "Widgets", keywords: ["chat buddy", "robot", "mascot", "Mangalore", "copilot"],
    description: "A roaming robot with a chat panel. Click to talk, drag to pin, or let it hop around the workspace.", scripted: true, variants: single },
  { slug: "control-sidebar", name: "Control sidebar", category: "Layout", keywords: ["navigation", "rail", "dashboard", "monochrome", "light", "dark"],
    description: "A full-height network navigation rail with a sliding selection and a draggable edge. Open More to switch themes.", scripted: true, variants: single },
  { slug: "edge-toggle-sidebar", name: "Edge toggle sidebar", category: "Layout", keywords: ["dashboard", "navigation rail", "centered handle", "drag", "collapse"],
    description: "A dashboard sidebar that folds down to an icon rail. Click or drag the handle halfway down its edge.", scripted: true, variants: single },
  { slug: "liquid-glass-sidebar", name: "Liquid glass sidebar", category: "Layout", keywords: ["film reels", "sidebar", "clear glass", "navigation"],
    description: "A translucent film-library sidebar, with working collection filters and light and dark appearances.", scripted: true, variants: single },
  { slug: "grain-gradient-sign-in", name: "Grain gradient sign-in", category: "Layout", keywords: ["login", "authentication", "paper", "WebGL", "orange"],
    description: "A paper-textured sign-in form beside an animated orange grain gradient.", scripted: true, variants: single },
  { slug: "cobalt-glass-sign-in", name: "Cobalt glass sign-in", category: "Layout", keywords: ["Cybertron", "login", "mouse animation", "WebGL", "fluted"],
    description: "Pointer-driven ripples bend the reflections in a fluted cobalt sign-in panel.", scripted: true, variants: single },
  ...cinemaFooters,
  { slug: "device-blueprint", name: "Device blueprint", category: "Widgets", keywords: ["exploded view", "assembly", "schematic", "cassette", "isometric"],
    description: "Explore a cassette player in an exploded drawing. Follow the labels to each part or assemble the layers.", scripted: false, variants: single },
  { slug: "glyph-scramble-footer", name: "Glyph scramble links", category: "Footers", keywords: ["footer", "link", "scramble", "text", "shimmer"],
    description: "A highlight sweeps across the text. Hover or focus a link to resolve its letters between an orange pixel and a sliding arrow.", scripted: true, variants: single },
  { slug: "paper-textures", name: "Paper textures", category: "Backgrounds", keywords: ["backgrounds", "cinema", "grain", "dither"],
    description: "Six print textures for film programs, with tiled surfaces and softly fading section textures.", scripted: false, variants: {
      "All textures": "index.html", "Dithered paper": "dither.html", Engraved: "engraved.html", Pinstripe: "pinstripe.html",
      "Film grain": "film.html", "Soft grain": "grain.html", "Dark speckle": "speckle.html",
    } },
  { slug: "pixel-story-card", name: "Pixel story card", category: "Cards", keywords: ["mosaic", "flip tiles", "pixel art", "cinema"], description: "Five illustrated film scenes flip into view tile by tile. Hover to hold a frame or use the arrow keys to explore.", scripted: true, variants: single },
  { slug: "stamps", name: "Stamps", category: "Cards", keywords: ["aviation", "aircraft", "tiger", "peonies", "postage", "Wano"],
    description: "Choose a stamp to open its source file.", scripted: false, variants: {
    "All stamps": "index.html", "Full bleed": "full-bleed.html", Classic: "classic.html", Experimental: "experimental.html",
  } },
] as const;

export type NativeEntry = typeof nativeCatalog[number];
