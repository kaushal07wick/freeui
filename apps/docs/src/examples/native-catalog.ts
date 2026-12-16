const single = { Default: "index.html" };

export const chartCatalog = [
  { slug: "activity-skyline", name: "Activity skyline", keywords: ["3D", "3D chart", "isometric chart"], description: "Inspect a year of file activity as rising isometric towers, stacked by format and scaled by bytes." },
  { slug: "payments-funnel", name: "Payments funnel chart", navName: "Payments funnel", description: "Follow five payment stages, pin a stage, and switch between counts and conversion percentages." },
  { slug: "retention-step", name: "Retention step chart", navName: "Retention step line", description: "Trace weekly retention on a stepped line and move the marker to read each percentage." },
  { slug: "transaction-dot-matrix", name: "Transaction dot matrix", description: "Explore transaction volumes as columns of green dots with a daily readout." },
  { slug: "customer-dot-matrix", name: "Customer dot matrix", description: "Compare customer counts across days with a blue dot matrix and a peak-day marker." },
  { slug: "conversion-columns", name: "Conversion column chart", navName: "Conversion columns", description: "Compare conversion stages with striped columns and switch reporting periods." },
  { slug: "product-segmented-bars", name: "Product segmented bar chart", navName: "Product bar segments", description: "Read five product metrics on horizontal segmented bars and switch months." },
  { slug: "support-ticket-bubbles", name: "Support ticket bubble chart", navName: "Support bubbles", description: "Explore ticket counts by status with linked bubbles and summary tiles." },
  { slug: "user-activity-columns", name: "User activity column chart", navName: "User activity columns", description: "Inspect monthly activity by hovering a column or highlighting a user segment." },
  { slug: "task-progress-fill", name: "Task progress fill chart", navName: "Task progress fills", description: "Explore task counts and completion percentages in three overlapping fill gauges." },
  { slug: "portfolio-range", name: "Portfolio range chart", navName: "Portfolio range", description: "Compare actual and potential portfolio value by dragging a date range or choosing a time period." },
] as const;

export const nativeCatalog = [
  ...chartCatalog.map(chart => ({ ...chart, category: "Charts", scripted: true, variants: single } as const)),
  { slug: "upload-hud", name: "Upload HUD", category: "Feedback", keywords: ["upload animation", "file", "progress", "gauge", "transfer"],
    description: "Follow a transfer with an orbiting indicator, segmented gauge, live throughput, and an approval state.", scripted: true, variants: single },
  { slug: "user-chip", name: "User chip", category: "Controls", keywords: ["account", "profile", "notifications"],
    description: "A recessed account chip with a notification bell, account details, and light and dark themes.", scripted: true, variants: single },
  { slug: "folders", name: "Folders", category: "Cards", keywords: ["Glass folder", "Skynet folder cards", "Original", "Folded pocket", "Clean"], description: "Four interactive folders with layered covers and file previews.", scripted: true, variants: {
    "All folders": "index.html", Glass: "glass.html", Original: "original.html", "Folded pocket": "folded-pocket.html", Clean: "clean.html",
  } },
  { slug: "cursor-robot", name: "Cursor robot", category: "Widgets", keywords: ["IRIS", "3D", "pointer follower", "mascot"],
    description: "A chrome robot turns its head and shoulders to follow your pointer.", scripted: true, variants: single },
  { slug: "turntable", name: "Turntable", category: "Widgets", description: "Spin a dot-printed record, change its speed, and turn the volume dial.", scripted: true, variants: single },
  { slug: "departures-board", name: "Departures board", category: "Widgets", description: "A split-flap departure display with changing trains and platforms.", scripted: true, variants: single },
  { slug: "rain-window", name: "Rain window", category: "Widgets", description: "A weather window with moving raindrops and a switch to clear skies.", scripted: true, variants: single },
  { slug: "tea-timer", name: "Tea timer", category: "Widgets", description: "Turn the dial to set a steeping time, then start or pause the countdown.", scripted: true, variants: single },
  { slug: "receipt-printer", name: "Receipt printer", category: "Widgets", description: "Print and tear off an itemized paper receipt.", scripted: true, variants: single },
  { slug: "vu-recorder", name: "VU recorder", category: "Widgets", description: "A simulated playback deck with a moving VU needle, pause, and rewind.", scripted: true, variants: single },
  { slug: "paper-textures", name: "Paper textures", category: "Layout", keywords: ["backgrounds", "Osmogrep", "grain", "dither"],
    description: "Six paper backgrounds from Osmogrep, with tiled surfaces and softly fading section textures.", scripted: false, variants: {
      "All textures": "index.html", "Dithered paper": "dither.html", Engraved: "engraved.html", Pinstripe: "pinstripe.html",
      "Film grain": "film.html", "Soft grain": "grain.html", "Dark speckle": "speckle.html",
    } },
  { slug: "sand-footer", name: "Sand footer", category: "Layout", keywords: ["terrain", "landscape", "sand", "hover", "footer"],
    description: "Rake the dune with your pointer. Sand gathers along the furrow and settles into a day or night landscape.", scripted: true, variants: single },
  { slug: "project-stamps", name: "Project stamps", category: "Cards", keywords: ["portfolio", "postage", "Osmogrep", "gallery"],
    description: "Seven illustrated project stamps with perforated edges, hover summaries, and a keyboard-accessible detail view.", scripted: true, variants: single },
  { slug: "aviation-stamps", name: "Aviation stamps", category: "Cards", description: "Three dithered aircraft prints in classic, experimental, and full-bleed editions.", scripted: false, variants: {
    "All stamps": "index.html", "F-22 · Classic": "f22-classic.html", "SR-71 · Classic": "sr71-classic.html", "B-2 · Classic": "b2-classic.html",
    "F-22 · Experimental": "f22-experimental.html", "SR-71 · Experimental": "sr71-experimental.html", "B-2 · Experimental": "b2-experimental.html",
    "F-22 · Full bleed": "f22-full.html", "SR-71 · Full bleed": "sr71-full.html", "B-2 · Full bleed": "b2-full.html",
  } },
] as const;

export type NativeEntry = typeof nativeCatalog[number];
