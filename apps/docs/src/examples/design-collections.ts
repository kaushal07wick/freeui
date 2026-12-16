const backgrounds = [
  ["aurora", "Aurora", "A soft diagonal band moves from slate blue through amber and ember red on charcoal."],
  ["obsidian-ember", "Obsidian Ember", "Orange and rose light pools over textured charcoal."],
  ["pure-graphite", "Pure Graphite", "A faint dot grid catches the light over a graphite surface."],
  ["bone", "Bone", "Soft stone shadows fall across warm ivory paper."],
  ["paper-and-ink", "Paper & Ink", "Indigo and vermilion ink bleed into off-white paper."],
  ["midnight-iris", "Midnight Iris", "Violet, blue, and pink overlap on a grainy indigo field."],
  ["deep-teal-mist", "Deep Teal Mist", "Soft teal light rises through a dark green haze."],
  ["crimson-noir", "Crimson Noir", "Overlapping wine, rose, and plum glows on black."],
  ["graphite-dusk", "Graphite Dusk", "A peach sun reflects across a narrow graphite horizon."],
  ["dithered-halo", "Dithered Halo", "Two pixelated rings surround a warm amber glow."],
  ["fluted-smoke", "Fluted Smoke", "Reeded glass breaks up a smoky grey gradient and an orange reflection."],
] as const;

const layouts = [
  ["frosted-phosphor-sidebar", "Frosted Phosphor sidebar", "A frosted navigation panel with pixel labels, a tool grid, and ASCII meters.", false],
  ["ascii-monolith-sidebar", "ASCII Monolith sidebar", "A monochrome terminal sidebar with numbered rows and block-character meters.", false],
  ["pixel-rail-sidebar", "Pixel Rail sidebar", "A pixel-art icon rail sits beside a glass drawer of pinned folders and a load graph.", false],
  ["liquid-edge-sidebar", "Liquid Edge sidebar", "Collapse a floating glass sidebar, switch wallpapers, and adjust the frost.", true],
  ["tahoe-float", "Tahoe Float", "A floating toolbar follows a glass sidebar as it slides across a terminal window.", true],
  ["signal-workspace", "Signal workspace", "An incoming alert lights up a terminal pane and draws the active selection to it.", true],
  ["blocks-command", "Blocks Command", "A command palette types a query, selects a result, and adds a terminal output block.", true],
  ["spaces-workspace", "Spaces workspace", "Three workspaces change the window tint and slide their session lists into view.", true],
  ["rail-morph", "Rail Morph", "A full-width navigation panel folds into an icon rail with tooltips.", true],
] as const;

const marks = [
  ["mark-jellyfish", "Jellyfish mark", "A jellyfish pulses its bell as its tentacles trail into dither."],
  ["mark-octopus", "Octopus mark", "An octopus blinks and curls its eight arms in sequence."],
  ["mark-planchette", "Planchette mark", "A spirit-board pointer glides in a figure eight."],
  ["mark-moth", "Moth mark", "A moth beats its patterned wings through dithered frames."],
  ["mark-lantern", "Lantern mark", "A flame flickers inside a lantern, casting a soft halo."],
  ["mark-comet", "Comet mark", "A comet leaves a tapered tail as it crosses a field of stars."],
  ["mark-eye", "Eye mark", "An eye looks around and blinks, drawn in rows of glyphs."],
  ["mark-orbit", "Orbit mark", "Three electrons trace intersecting rings around a nucleus."],
  ["mark-tide", "Tide mark", "Four waves roll at different speeds beneath a low sun."],
  ["mark-keyhole", "Keyhole mark", "Light pulses through a keyhole and spills into a ring of rays."],
  ["mark-moon", "Moon mark", "A cratered moon cycles through its phases among the stars."],
  ["mark-vortex", "Vortex mark", "Three arms spiral into a slowly turning vortex."],
  ["mark-hourglass", "Hourglass mark", "Sand runs into the lower bulb before the hourglass flips."],
  ["mark-cat", "Cat mark", "A cat twitches one ear and follows a point with blinking eyes."],
  ["mark-mushroom", "Mushroom mark", "Spores float upward around a spotted mushroom cap."],
  ["mark-prompt", "Prompt mark", "A terminal cursor types a line, waits, then erases it."],
  ["mark-lighthouse", "Lighthouse mark", "A lighthouse beam sweeps across a moving sea."],
  ["mark-paper-plane", "Paper plane mark", "A folded plane glides through the air with a dotted trail."],
  ["mark-slime", "Slime mark", "Four blobs flow together and pull apart."],
  ["mark-radar", "Radar mark", "A rotating radar sweep reveals blips that gradually fade."],
  ["mark-owl", "Owl mark", "An owl glances from side to side and blinks slowly."],
] as const;

const variants = { Default: "index.html" };
export const designCollections = [
  ...backgrounds.map(([slug, name, description]) => ({
    slug, name, description, variants, category: "Backgrounds", scripted: false, keywords: ["Antimatter", "wallpaper"],
  } as const)),
  ...layouts.map(([slug, name, description, scripted]) => ({
    slug, name, description, variants, category: "Layout", scripted, keywords: ["Antimatter", "terminal", "sidebar"],
  } as const)),
  ...marks.map(([slug, name, description]) => ({
    slug, name, description, variants, category: "Marks", scripted: true, keywords: ["Ghostboard", "ASCII", "blocks", "Braille", "dither"],
  } as const)),
];
