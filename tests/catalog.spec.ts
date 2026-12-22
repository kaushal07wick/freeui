import { pickOption } from "./pick-option";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { createRequire } from "node:module";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { unzipSync } from "fflate";
import ts from "typescript";
import { test, expect, type Page } from "@playwright/test";

const cinemaFooterNames = ["Animated directory", "Blue timeline", "Charged bars", "Folder index", "Illuminated wordmark", "Line study", "Marquee reveal", "Night horizon", "Orange grid", "Sand footer", "Silver screen"];
const layoutNames = [
  "Cobalt glass sign-in", "Control sidebar", "Frosted Phosphor sidebar", "Glass ticket CTA",
  "Grain gradient sign-in", "Pixel Rail sidebar", "Screening marquee", "Shop shutter",
];
const componentNames = [
  ...layoutNames,
  ...cinemaFooterNames,
  "Fluted glass rectangle",
  "Glass feature grid", "Editorial directory footer",
  "Amber Fluted Glass", "Aurora", "Cobalt Prism Glass", "Copper Ripple Glass", "Coral Prism Glass", "Crimson Noir",
  "Deep Teal Mist", "Dithered Halo", "Fluted Smoke", "Graphite Dusk", "Koi pond", "Midnight Iris", "Neon Corrugated Wave",
  "Obsidian Ember", "Paper & Ink", "Peach Ember", "Pure Graphite", "Sage Ripple Glass", "Teal & Amber Lightscape",
  "Confidential folder", "Dynamic info", "I/O knob", "Social links button",
  "Folders", "Halftone case cards", "Pixel story card", "Stamps",
  "Activity skyline", "Conversion column chart", "Customer dot matrix", "Payments funnel chart",
  "Portfolio range chart", "Product segmented bar chart", "Retention step chart", "Support ticket bubble chart",
  "Task progress fill chart", "User activity column chart",
  "Bi-search modal with detail", "Search modal", "Menu bar", "Recessed inset", "User chip",
  "Assistant orb", "Connection badge", "Upload HUD",
  "Glyph scramble links", "Halftone wordmark footer", "Paper textures",
  "Marks",
  "Cursor robot", "Departures board", "Split-flap message board", "Device blueprint", "Halftone storm cloud", "Halftone type specimen", "Mac mini hand", "Rain window", "Receipt printer",
  "Tea timer", "Turntable", "Vinyl player", "VU recorder",
];

const sidebarLabels: Record<string, string> = {
  "Menu bar": "Menu bar New",
  "Confidential folder": "Confidential folder New",
  "Dynamic info": "Dynamic info New",
  "I/O knob": "I/O knob New",
  "Social links button": "Social links button New",
  "Conversion column chart": "Conversion columns",
  "Payments funnel chart": "Payments funnel",
  "Portfolio range chart": "Portfolio range",
  "Product segmented bar chart": "Product bar segments",
  "Retention step chart": "Retention step line",
  "Support ticket bubble chart": "Support bubbles",
  "Task progress fill chart": "Task progress fills",
  "User activity column chart": "User activity columns",
};
const sidebarNames = componentNames.map(name => sidebarLabels[name] ?? name);

test("visitors can fuzzy-search and browse the component directory", async ({ page }) => {
  await page.goto("./");
  const entrance = page.getByRole("dialog", { name: "FreeUI shop entrance" });
  await expect(entrance.getByRole("heading", { name: "This shutter is a component, too." })).toBeVisible();
  await entrance.getByRole("button", { name: "Show components" }).focus();
  await page.keyboard.press("Enter");
  await expect(entrance).toBeHidden();
  await expect(page.getByRole("heading", { level: 1, name: "Component library" })).toBeFocused();

  const index = page.getByRole("navigation", { name: "Component navigation" });
  const links = index.getByRole("list").getByRole("link");
  const parents = index.getByRole("list", { name: "Catalog categories" }).getByRole("button");
  await expect(parents).toHaveText(["Components", "Backgrounds", "Footers"]);
  const names: string[] = [];
  for (const parent of ["Components", "Backgrounds", "Footers"]) {
    const button = index.getByRole("button", { name: parent, exact: true });
    await button.click();
    const back = index.getByRole("button", { name: /back to categories/i });
    await expect(back).toBeFocused();
    const lists = index.getByRole("list");
    await expect(lists).toHaveCount(parent === "Components" ? 7 : parent === "Backgrounds" ? 2 : 1);
    for (const list of await lists.all()) {
      const group = (await list.getByRole("link").allTextContents()).map(name => name.trim());
      expect(group).toEqual([...group].sort((a, b) => a.localeCompare(b, "en")));
      names.push(...group);
    }
    if (parent === "Components") await expect(index.getByRole("list", { name: "Layout", exact: true }).getByRole("link")).toHaveText(layoutNames);
    if (parent === "Footers") await expect(links).toHaveText([...cinemaFooterNames, "Editorial directory footer", "Glyph scramble links", "Halftone wordmark footer"].sort());
    if (parent === "Backgrounds") {
      await expect(index.getByRole("list", { name: "Animated" }).getByRole("link")).toHaveText(["Koi pond", "Sand footer"]);
      await expect(index.getByRole("list", { name: "Still" }).getByRole("link", { name: "Paper textures" })).toBeVisible();
    }
    await back.press("Enter");
    await expect(button).toBeFocused();
  }
  expect(names.sort()).toEqual([...sidebarNames, "Sand footer"].sort());
  await page.keyboard.press("/");
  const search = index.getByRole("searchbox");
  await expect(search).toBeFocused();
  await search.fill("menu bar");
  await expect(index.getByRole("link", { name: "Menu bar New", exact: true }).getByText("New")).toBeVisible();
  await search.fill("unknown");
  await expect(index.getByText("No matching components.")).toBeVisible();
  await index.getByRole("button", { name: "Clear search" }).click();
  await expect(parents).toHaveText(["Components", "Backgrounds", "Footers"]);
  for (const query of ["Product bar segments", "Product segmented bar chart"]) {
    await search.fill(query);
    await expect(links.first()).toHaveText("Product bar segments");
    await expect(links.first()).toHaveAttribute("title", "Product segmented bar chart");
  }
  await search.fill("charts");
  await expect(index.getByRole("link", { name: "Customer dot matrix", exact: true })).toBeVisible();
  await expect(index.getByRole("link", { name: "Transaction dot matrix", exact: true })).toHaveCount(0);
  await search.fill("cnnection bdge");
  await expect(links.first()).toHaveText("Connection badge");
  await links.first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Connection badge");
  await expect(links.first()).toHaveAttribute("aria-current", "page");
  await expect(search).toHaveValue("cnnection bdge");
});

test("the sidebar marks the current component on navigation and Back", async ({ page }) => {
  await page.goto("components/");
  const index = page.getByRole("navigation", { name: "Component navigation" });
  await index.getByRole("button", { name: "Components", exact: true }).click();
  const badge = index.getByRole("link", { name: "Connection badge" });
  const inset = index.getByRole("link", { name: "Recessed inset" });
  await badge.click();
  await expect(page.locator("#component-rail")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(badge).toHaveCSS("background-color", "rgb(237, 237, 238)");
  await inset.hover();
  await expect(inset).toHaveCSS("background-color", "rgb(247, 247, 247)");
  await inset.click();
  await expect(inset).toHaveAttribute("aria-current", "page");
  await page.goBack();
  await expect(badge).toHaveAttribute("aria-current", "page");
  await expect(badge).toHaveCSS("background-color", "rgb(237, 237, 238)");
  expect(await badge.evaluate(el => getComputedStyle(el, "::after").content)).toBe("none");
  await expect(index.locator('a svg[fill="currentColor"][aria-hidden="true"]')).toHaveCount(await index.getByRole("link").count());
  const chartGlyphs = await index.getByRole("list", { name: "Charts" }).locator("svg").evaluateAll(icons => icons.map(icon => icon.innerHTML));
  expect(new Set(chartGlyphs).size).toBe(chartGlyphs.length);
});

test("browsing sidebar categories keeps the open preview until a component is selected", async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("components/aurora/");
    const toggle = page.getByRole("button", { name: "Open sidebar" });
    if (width === 390) await toggle.click();
    const rail = page.getByRole("navigation", { name: "Component navigation" });
    await expect(rail.getByRole("link", { name: "Aurora", exact: true })).toHaveAttribute("aria-current", "page");
    const title = await rail.getByRole("heading", { name: "Backgrounds", exact: true }).boundingBox();
    const field = await rail.getByRole("searchbox").locator("..").boundingBox();
    expect(Math.abs(title!.x + title!.width / 2 - field!.x - field!.width / 2)).toBeLessThan(1);
    expect(title!.y + title!.height).toBeLessThan(field!.y);
    const preview = await page.locator(".detail-stage iframe").elementHandle();
    const back = rail.getByRole("button", { name: /back to categories/i });
    const hitArea = await back.boundingBox();
    expect(hitArea!.width).toBeCloseTo(field!.width, 0);
    await back.click({ position: { x: hitArea!.width - 4, y: hitArea!.height / 2 } });
    await rail.getByRole("button", { name: "Footers", exact: true }).click();
    await expect(page).toHaveURL("components/aurora/");
    expect(await preview!.evaluate(frame => frame.isConnected)).toBe(true);
    await rail.getByRole("link", { name: "Sand footer" }).click();
    await expect(page).toHaveURL("components/sand-footer/");
    if (width === 390) await toggle.click();
    await expect(rail.getByRole("link", { name: "Sand footer" })).toHaveAttribute("aria-current", "page");
    await page.goBack();
    if (width === 390) await toggle.click();
    await expect(rail.getByRole("link", { name: "Aurora", exact: true })).toHaveAttribute("aria-current", "page");
  }
});

test("selecting components keeps the directory at the same scroll position", async ({ page }) => {
  // Exercise the router's detach-and-reinsert fallback even in browsers with state-preserving moves.
  await page.addInitScript(() => Object.defineProperty(Element.prototype, "moveBefore", { value: undefined, configurable: true }));
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 650 });
    await page.goto("components/user-chip/");
    const toggle = page.locator("#sidebar-toggle");
    const directory = page.locator("#component-directory");
    const link = directory.getByRole("link", { name: "Portfolio range", exact: true });
    if (width === 390) await toggle.click();
    await link.evaluate(el => el.scrollIntoView({ block: "center" }));
    const offset = await directory.evaluate(el => el.scrollTop);
    expect(offset).toBeGreaterThan(100);

    await link.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Portfolio range chart");
    if (width === 390) await toggle.click();
    await expect(link).toHaveAttribute("aria-current", "page");
    await expect(directory).toHaveJSProperty("scrollTop", offset);

    if (width === 390) await toggle.click();
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("User chip");
    if (width === 390) await toggle.click();
    await expect(directory).toHaveJSProperty("scrollTop", offset);
  }
});

test("the Docs wordmark stays cobalt on its white header in either color scheme", async ({ page }) => {
  await page.goto("guides/installation/");
  const image = page.getByRole("link", { name: "FreeUI home" }).locator("img");
  await page.goto(await image.evaluate(img => img.src));
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator("#brand")).toHaveCSS("fill", "rgb(36, 78, 184)");
  }
});

test("the component list scrolls without extending the page below the preview", async ({ page }) => {
  for (const viewport of [{ width: 1920, height: 1000 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto("components/user-chip/");
    if (viewport.width === 390) await page.locator("#sidebar-toggle").click();
    const directory = page.locator("#component-directory");
    await directory.getByRole("link").last().scrollIntoViewIfNeeded();
    expect(await directory.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(viewport.height);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await page.getByRole("searchbox").fill("robot");
    await expect(directory.getByRole("link", {name: "Cursor robot"})).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(viewport.height);
  }
});

test("the sidebar toggle appears on header hover and keyboard focus", async ({ page }) => {
  await page.goto("components/");
  const header = page.locator(".mast-brand");
  const toggle = header.getByRole("button");
  const content = page.getByRole("heading", { name: "Component library" });
  await content.hover();
  await expect(toggle).toHaveCSS("opacity", "0");
  await header.hover();
  await expect(toggle).toHaveCSS("opacity", "1");
  await toggle.click();
  await expect(toggle).toHaveAccessibleName("Open sidebar");
  await content.hover();
  await expect(toggle).toHaveCSS("opacity", "0");
  await header.getByRole("link").focus();
  await page.keyboard.press("Tab");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveCSS("opacity", "1");
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAccessibleName("Close sidebar");
});

test("the directory uses the viewport and expands when the sidebar closes", async ({ page }) => {
  await page.goto("components/");
  const gallery = page.locator(".overview-links");
  const rail = page.locator("#component-rail");
  for (const [width, columns] of [[320, 1], [768, 2], [1440, 3], [1920, 4], [3440, 8]]) {
    await page.setViewportSize({ width, height: 900 });
    const viewport = await page.evaluate(() => document.documentElement.clientWidth);
    await expect.poll(() => page.locator("#main").evaluate(el => el.getBoundingClientRect().width)).toBe(viewport);
    await expect.poll(() => gallery.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(columns);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport);
  }
  await expect(page.locator("footer:not([inert] footer)")).toHaveCount(0);
  await expect(rail.getByRole("link", {name: "Docs", exact: true})).toBeVisible();
  await expect(page.locator("html")).toHaveCSS("overscroll-behavior-y", "none");
  const before = (await gallery.boundingBox())!;
  await page.getByRole("button", { name: "Close sidebar" }).click();
  await expect(rail).toBeHidden();
  expect((await gallery.boundingBox())!.width).toBeGreaterThan(before.width);
  await page.keyboard.press("Control+Backslash");
  await expect(rail).toBeVisible();
  await page.getByRole("button", { name: "Close sidebar" }).click();
  await page.keyboard.press("/");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(rail).toBeHidden();
  await expect(page.getByRole("button", { name: "Open sidebar" })).toBeFocused();
  await gallery.getByRole("link", { name: "Connection badge", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Connection badge");
  await expect(rail).toBeHidden();
});

test("catalog filters support arrow keys, report visible counts and include Sand in both collections", async ({ page }) => {
  await page.goto("components/");
  const filters = page.getByRole("group", { name: "Filter the collection" });
  const entries = page.getByRole("list", { name: "Catalog entries" });
  const links = entries.getByRole("link");
  const sand = entries.getByRole("link", { name: "Sand footer", exact: true });
  const all = filters.getByRole("radio", { name: /^All\b/ });
  const fullCount = await links.count();
  await expect(all).toBeChecked();
  await expect(all).toHaveAccessibleName(new RegExp("^All\\s*" + fullCount + "$"));
  await all.focus();

  for (const section of ["Components", "Backgrounds", "Footers"]) {
    await page.keyboard.press("ArrowRight");
    const selected = filters.getByRole("radio", { name: new RegExp("^" + section + "\\b") });
    await expect(selected).toBeChecked();
    await expect(selected).toBeFocused();
    const count = await links.count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(fullCount);
    await expect(selected).toHaveAccessibleName(new RegExp("^" + section + "\\s*" + count + "$"));
    await expect(sand).toHaveCount(section === "Components" ? 0 : 1);
  }

  await all.locator("..").click();
  await expect(all).toBeChecked();
  await expect(links).toHaveCount(fullCount);
});

test("the shutter shows its package files and the selected usage example", async ({ page }) => {
  await page.goto("components/shop-shutter/");
  await page.getByRole("tab", { name: "Preview" }).press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Code" })).toBeFocused();
  const file = page.getByRole("combobox", { name: "Source file" });
  const source = page.locator(".source-view");
  for (const filename of ["ShopShutter.tsx", "ShopShutter.css"]) {
    await pickOption(page, "Source file", filename);
    await expect(file).toHaveText(filename);
    const original = readFileSync("packages/react/src/components/" + filename, "utf8");
    await expect(source).toHaveText(original);
  }
  await pickOption(page, "Source file", "Usage.tsx");
  const example = page.getByRole("group", { name: "Example" });
  const initial = await source.innerText();
  await example.getByRole("button").nth(1).click();
  await expect(source).toContainText("export default function Example()");
  await expect(source).not.toHaveText(initial);
});

for (const slug of ["connection-badge", "recessed-inset"]) {
  test(slug + " previews its states and copies a self-contained React example", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => {
        Object.assign(window, { copied: text });
      } } });
    });
    await page.goto("components/" + slug + "/");
    const preview = page.getByRole("tabpanel", { name: "Preview" });
    if (slug === "connection-badge") {
      const badges = preview.locator("[data-connection]");
      await expect(badges).toHaveText(["Online", "Live", "Offline", "Interrupted", "Connecting", "Unverified"]);
      await preview.getByRole("checkbox", { name: "Compact badges" }).check();
      await expect(preview.locator("[data-compact]")).toHaveCount(6);
      await expect(badges.first()).toHaveAttribute("title", "Online");
    } else {
      const rail = preview.getByRole("complementary", { name: "Control sidebar" });
      const nav = rail.getByRole("navigation", { name: "Primary navigation" });
      await expect(nav.getByRole("button")).toHaveText([
        "All photos", "Albums", "Contact sheets", "Selects", "People", "Places", "More", "Imports", "Exports",
      ]);
      await expect(rail).toHaveCSS("background-color", "rgb(255, 255, 255)");
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(0);
      const albums = nav.getByRole("button", { name: "Albums", exact: true });
      await albums.hover();
      await expect(albums).toHaveCSS("box-shadow", /inset/);
      const hoverShadow = await albums.evaluate(el => getComputedStyle(el).boxShadow);
      await page.mouse.down();
      await expect(albums).toHaveCSS("translate", "0px 1px");
      await expect(albums).not.toHaveCSS("box-shadow", hoverShadow);
      await page.mouse.up();
      await expect(albums).toHaveAttribute("aria-current", "page");
      const more = nav.getByRole("button", { name: "More", exact: true });
      await more.press("Enter");
      const theme = rail.getByRole("button", { name: "Dark theme" });
      await theme.press("Space");
      await expect(theme).toHaveAttribute("aria-pressed", "true");
      await expect(rail).toHaveCSS("background-color", "rgb(8, 8, 10)");
      await theme.press("Escape");
      await expect(more).toBeFocused();
      await rail.getByRole("button", { name: "Collapse sidebar" }).press("Enter");
      await expect(rail.getByRole("button", { name: "Expand sidebar" })).toHaveAttribute("aria-expanded", "false");
      await expect(albums).toHaveAttribute("title", "Albums");
      await rail.getByRole("button", { name: "Expand sidebar" }).press("Space");
      await page.setViewportSize({ width: 360, height: 550 });
      const bounds = await rail.boundingBox();
      const stage = await preview.boundingBox();
      expect(bounds!.y).toBeGreaterThanOrEqual(stage!.y);
      expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(stage!.y + stage!.height);
      await page.setViewportSize({ width: 1280, height: 720 });
    }
    await page.getByRole("tab", { name: "Code" }).click();
    await page.getByRole("button", { name: "Copy component" }).click();
    const copied = () => page.evaluate(() => (window as Window & { copied?: string }).copied ?? "");
    await expect.poll(copied).toContain("export default function App()");
    const app = await copied();
    expect(app).not.toMatch(/^import .*["']\./m);
    const compiled = ts.transpileModule(app, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } });
    const standalone = {} as { default: ComponentType };
    new Function("exports", "require", compiled.outputText)(standalone, createRequire(import.meta.url));
    expect(renderToStaticMarkup(createElement(standalone.default))).toContain(slug === "connection-badge" ? "Unverified" : 'aria-label="Primary navigation"');
    expect(app).toContain("Copyright (c) 2020 Phosphor Icons");
    await page.getByRole("button", { name: "Copy prompt" }).click();
    await expect.poll(copied).toContain("collections/network-overview/controls");
  });
}

async function checkNativeSource(page: Page, slug: string, filename: string) {
  await pickOption(page, "Source file", filename);
  const source = page.locator(".source-view");
  await expect(source).toHaveAttribute("aria-label", filename);
  const original = readFileSync(join("apps/docs/public/lab", slug, filename), "utf8");
  expect(await source.locator("code").textContent()).toBe(original);
}

async function checkDownload(page: Page, slug: string) {
  const link = page.getByRole("link", { name: "Download ZIP" });
  await expect(link).toHaveJSProperty("href", new URL("downloads/" + slug + ".zip", test.info().project.use.baseURL).href);
  const pending = page.waitForEvent("download");
  await link.click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe(slug + ".zip");
  const archive = unzipSync(readFileSync((await download.path())!));
  const directory = join("apps/docs/public/lab", slug);
  const files = readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter(file => file.isFile())
    .map(file => relative(directory, join(file.parentPath, file.name)).replaceAll("\\", "/"));
  expect(Object.keys(archive).sort()).toEqual([...files, "FreeUI-LICENSE.txt"].sort());
  for (const file of files) {
    expect(Buffer.from(archive[file]).equals(readFileSync(join(directory, file))), file).toBe(true);
  }
  expect(Buffer.from(archive["FreeUI-LICENSE.txt"]).toString()).toBe(readFileSync("LICENSE", "utf8"));
}

const standaloneImports = [
  ["payments-funnel", "Marvel premiere reservations", "#heads > *", 5],
  ["retention-step", "Jujutsu Kaisen return screenings", "#rsvg path", 1],
  ["customer-dot-matrix", "Shibuya attendance", ".dots .col", 15],
  ["conversion-columns", "Autobot auditions", ".cbars .cb", 4],
  ["product-segmented-bars", "Wakanda box office", ".pp .pr", 5],
  ["support-ticket-bubbles", "Autobot radio calls", ".bub .bb", 5],
  ["user-activity-columns", "Water Seven audiences", ".cols .uc", 5],
  ["task-progress-fill", "Cybertron final cut", "#tp .blk", 3],
  ["portfolio-range", "Marvel box office", "#tabs button", 6],
  ["user-chip", "User chip", ".user-chip", 1],
] as const;

for (const [slug, heading, marks, count] of standaloneImports) {
  test(slug + " has an individual preview, prompt, and runnable offline source", async ({ page, context }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: {
        writeText: async (text: string) => { Object.assign(window, { copied: text }); },
      } });
    });
    const clipboard = () => page.evaluate(() => (window as Window & { copied?: string }).copied ?? "");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("components/" + slug + "/");
    const frame = page.locator(".detail-stage iframe").contentFrame();
    await expect(frame.locator(marks)).toHaveCount(count);
    if (slug !== "user-chip") await expect(frame.getByRole("heading")).toHaveText([heading]);
    await page.getByRole("button", { name: "Copy prompt" }).click();
    await expect.poll(clipboard).toContain("/lab/" + slug);
    await page.getByRole("tab", { name: "Code" }).click();
    for (const file of ["index.html", "style.css", "script.js"]) {
      await checkNativeSource(page, slug, file);
    }
    await checkDownload(page, slug);
    await page.getByRole("button", { name: "Copy component" }).click();
    await expect.poll(clipboard).toContain("<!doctype html>");
    const html = await clipboard();
    const offline = await context.newPage();
    const errors: string[] = [];
    offline.on("pageerror", error => errors.push(error.message));
    await offline.route(/^https?:/, route => { errors.push(route.request().url()); return route.abort(); });
    await offline.emulateMedia({ reducedMotion: "reduce" });
    await offline.setContent(html);
    await expect(offline.locator(marks)).toHaveCount(count);
    if (slug === "user-chip") {
      await offline.getByRole("button", { name: "Account details" }).press("Enter");
      await expect(offline.locator("#account")).toBeVisible();
      await offline.keyboard.press("Escape");
      await expect(offline.locator("#account")).toBeHidden();
      await offline.getByRole("button", { name: "Notifications" }).click();
      await expect(offline.locator("#notifications")).toBeVisible();
      await offline.getByRole("button", { name: "Toggle theme" }).click();
      await expect(offline.locator("html")).toHaveAttribute("data-theme", "dark");
    } else {
      expect(html).toContain("data:font/woff2;base64,");
      await expect(offline.locator(".card, .tp")).toHaveCSS("opacity", "1");
      if (slug === "payments-funnel") {
        await offline.locator("#plot").press("ArrowRight");
        await expect(offline.locator("#inp")).toContainText("tickets reserved");
        await offline.getByLabel("Chart options").click();
        await offline.getByRole("menuitem", { name: /Show as %/ }).click();
        await expect(offline.locator("#heads b").first()).toHaveText("100%");
      } else if (slug === "retention-step") {
        await offline.locator("#rfig").press("ArrowRight");
        await expect(offline.locator("#rpill")).toHaveText("48%");
      } else if (slug.endsWith("dot-matrix")) {
        const pill = offline.locator(".pill");
        const before = await pill.textContent();
        await offline.locator(".dots").press("ArrowRight");
        await expect(pill).not.toHaveText(before!);
      } else if (slug === "task-progress-fill") {
        await offline.locator(".li").first().focus();
        await expect(offline.locator("#avgL")).toHaveText("Picture edit progress");
      } else if (slug === "portfolio-range") {
        await offline.getByRole("button", { name: "1M" }).click();
        await expect(offline.locator("#chg")).toHaveText("3.8%");
        const start = offline.getByRole("slider", { name: "Range start" });
        const value = Number(await start.getAttribute("aria-valuenow"));
        await start.press("ArrowRight");
        await expect(start).toHaveAttribute("aria-valuenow", String(value + 1));
      } else {
        const select = offline.getByRole("combobox", { name: "Reporting period" });
        await offline.locator('.period svg[slot="icon"]').click();
        await expect(select).toHaveAttribute("aria-expanded", "true");
        const second = offline.getByRole("option").nth(1);
        const label = await second.innerText();
        await second.click();
        await expect(select).toHaveText(label);
        if (slug === "support-ticket-bubbles") {
          const tile = offline.locator('.tl[data-status="Relaying"]');
          await tile.focus();
          const bubble = offline.locator(".bb.hot");
          await expect(bubble).toHaveAttribute("data-status", "Relaying");
          await expect(bubble).toHaveText((await tile.locator("span").first().textContent())!);
        }
      }
    }
    expect(errors).toEqual([]);
    await offline.close();
  });
}

const widgetInteractions = [
  { slug: "turntable", control: "#record-speed", output: "#record-speed", before: "33", after: "45" },
  { slug: "departures-board", control: "#next-trains", output: "#next-station", before: "Next: Wakanda · boarding in 19 min", after: "Next: Wano · boarding in 19 min" },
  { slug: "rain-window", control: "#weather-toggle", output: "#degrees", before: "6", after: "12" },
  { slug: "tea-timer", control: "#tea-start", output: "#tea-start", before: "Start timer", after: "Pause timer" },
  { slug: "receipt-printer", control: "#tear-receipt", output: "#print-status", before: "", after: "Receipt torn off." },
  { slug: "vu-recorder", control: "#recorder-toggle", output: "#rec-state span", before: "REC", after: "PAUSED" },
];

for (const { slug, control, output, before, after } of widgetInteractions) {
  test(slug + " runs in Preview, replays, and ships its complete source", async ({ page, baseURL }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("components/" + slug + "/");
    const iframe = page.locator(".detail-stage iframe");
    await expect(iframe).toHaveJSProperty("src", new URL("lab/" + slug + "/index.html", baseURL).href);
    const widget = iframe.contentFrame();
    await expect(widget.locator(output)).toHaveText(before);
    await widget.locator(control).click();
    await expect(widget.locator(output)).toHaveText(after);
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(widget.locator(output)).toHaveText(before);

    await page.getByRole("tab", { name: "Code" }).click();
    await expect(iframe).toHaveCount(0);
    await checkNativeSource(page, slug, "index.html");
    await checkNativeSource(page, slug, "style.css");
    await checkNativeSource(page, slug, "script.js");
    await checkDownload(page, slug);
  });
}

test("Glass opens from the keyboard and Replay inside the Folders collection", async ({ page, baseURL }) => {
  const slug = "folders";
  await page.goto("components/" + slug + "/");
  const iframe = page.locator('#glass iframe');
  await expect(iframe).toHaveJSProperty("src", new URL("lab/folders/glass.html", baseURL).href);
  const folder = iframe.contentFrame().getByRole("button", { name: "Files", exact: true });
  await expect(folder).toHaveAttribute("aria-pressed", "false");
  await folder.press("Space");
  await expect(folder).toHaveAttribute("aria-pressed", "true");
  await folder.click();
  await expect(folder).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("button", { name: "Replay" }).click();
  await expect(folder).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("tab", { name: "Code" }).click();
  await checkNativeSource(page, slug, "glass.html");
  await checkNativeSource(page, slug, "style.css");
  await checkNativeSource(page, slug, "script.js");
  await checkNativeSource(page, slug, "material-texture.html");
});

const artFamilies = [
  { slug: "stamps", art: "figure.stamp", files: [
    "full-bleed.html", "classic.html", "experimental.html",
  ] },
  { slug: "folders", art: "article, button.glass-folder", files: [
    "glass.html", "tech-mono-straight.html", "tech-mono-folder.html", "material-texture.html",
  ] },
];

for (const { slug, files, art } of artFamilies) {
  test(slug + " opens with every design and offers each source file", async ({ page }) => {
    await page.goto("components/" + slug + "/");
    await expect(page.getByLabel("Example")).toHaveCount(0);
    if (slug === "stamps") {
      const frame = page.frameLocator(".detail-stage iframe");
      await expect(frame.locator(art)).toHaveCount(files.length);
      await expect(frame.locator(".stamp-name")).toHaveText(["Full bleed", "Classic", "Experimental"]);
      for (const stamp of await frame.locator(art).all()) await expect(stamp).toBeInViewport({ ratio: 1 });
      await expect.poll(() => frame.locator("img").evaluateAll(images =>
        images.every(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)
      )).toBe(true);
    } else {
      const contents = page.getByRole("navigation", { name: "Folder contents" });
      const frames = page.locator("freeui-example-gallery iframe");
      await expect(frames).toHaveCount(files.length);
      const boxes = await frames.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
      expect(boxes.every((box, i) => !i || (box.x === boxes[0].x && box.top > boxes[i - 1].bottom))).toBe(true);
      expect((await contents.boundingBox())!.x).toBeGreaterThan(boxes[0].right);
      const material = contents.getByRole("link", { name: "Material Texture" });
      await material.click();
      await expect(material).toHaveAttribute("aria-current", "location");
      const card = frames.last().contentFrame().locator("article");
      await card.hover();
      await expect(card.locator(".clean-folder-card__file").first()).toBeVisible();
      await expect.poll(() => card.locator("img").evaluateAll(images =>
        images.every(image => image.complete && image.naturalWidth > 0)
      )).toBe(true);
    }
    await page.getByRole("tab", { name: "Code" }).click();
    await checkNativeSource(page, slug, "index.html");
    for (const file of files) await checkNativeSource(page, slug, file);
    const html = readdirSync(join("apps/docs/public/lab", slug)).filter(name => name.endsWith(".html"));
    expect(html.sort()).toEqual(["index.html", ...files].sort());
    await checkNativeSource(page, slug, "style.css");
    await checkDownload(page, slug);
  });
}

test("the storefront switches and copies npm, npx and shadcn commands before lifting the shutter", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { value: {
    writeText: (value: string) => sessionStorage.setItem("copied", value)
  } }));
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("./");
  const door = page.getByRole("dialog");
  const install = door.getByRole("group", { name: "FreeUI installation" });
  for (const [name, command] of [
    ["npx", "npx addfmb freeui"],
    ["npm", "npm install -g freeui-cli"],
    ["shadcn", "npx shadcn add https://freeui.frommybalcony.com/r/shop-shutter.json"],
  ]) {
    await install.getByRole("button", { name, exact: true }).press("Enter");
    const code = install.locator("code");
    await expect(code).toHaveText(command);
    if (name === "shadcn") {
      await expect(code).toHaveAttribute("title", command);
      expect(await code.evaluate(el => el.clientHeight <= Math.ceil(parseFloat(getComputedStyle(el).lineHeight)))).toBe(true);
    }
    await install.getByRole("button", { name: "Copy " + name + " command" }).press("Space");
    await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toBe(command);
    await expect(door).toBeVisible();
    expect(await install.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await expect(install.getByRole("link", { name: "Buy me a coffee" })).toHaveAttribute("href", process.env.PUBLIC_BUY_ME_A_COFFEE_URL || "https://buymeacoffee.com/kaushalc64h");
  await door.getByRole("button", { name: "Show components" }).click();
  await expect(door).toBeHidden();
});

test("install commands copy when the asynchronous clipboard is unavailable", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await page.goto("components/stamps/");
  await page.getByLabel("Installation options").click();
  await page.getByRole("button", { name: "Copy npx command" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeFocused();
  await expect(page.locator(".install-menu code")).toContainText(["npx addfmb freeui-cli add stamps", "npx shadcn@latest add https://freeui.frommybalcony.com/r/stamps.json"]);
});

test("the toolbar exposes available installs, copies a component prompt, and enters fullscreen", async ({ page, baseURL }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => sessionStorage.setItem("copied", text) } });
  });
  await page.goto("components/stamps/");
  const options = page.getByLabel("Installation options");
  await options.click();
  await expect(page.getByRole("link", { name: "Download source ZIP" })).toHaveJSProperty("href", new URL("downloads/stamps.zip", baseURL).href);
  await page.getByRole("button", { name: "Copy npm install" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toBe("npm install -g freeui-cli && freeui add stamps");
  await page.getByRole("button", { name: "Copy npx command" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toBe("npx addfmb freeui-cli add stamps");
  await page.getByRole("button", { name: "Copy shadcn command" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toBe("npx shadcn@latest add https://freeui.frommybalcony.com/r/stamps.json");
  await options.press("Escape");
  await expect(page.getByRole("link", { name: "Download source ZIP" })).toBeHidden();
  await page.getByRole("tab", { name: "Code" }).click();
  await pickOption(page, "Source file", "experimental.html");
  await page.getByRole("button", { name: "Copy prompt" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toContain("experimental.html");
  const expand = page.getByRole("button", { name: "Open full screen" });
  await expand.click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.className)).toBe("playground");
  await page.getByRole("button", { name: "Exit full screen" }).click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement)).toBeNull();
  await page.goto("components/shop-shutter/");
  await options.click();
  await page.getByRole("button", { name: "Copy npm install" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toBe("npm install @kaushal1234/freeui");
});

test("the default folder gallery keeps all four styles reachable on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto("components/folders/");
  const contents = page.getByRole("navigation", { name: "Folder contents" });
  await contents.getByText("Contents", { exact: true }).click();
  await expect(contents.getByRole("link")).toHaveText(["Glass", "Tech Mono Straight", "Tech Mono Folder", "Material Texture"]);
  await contents.getByRole("link", { name: "Material Texture" }).click();
  await expect(page).toHaveURL(/#material-texture$/);
  await expect(contents.locator("details")).not.toHaveAttribute("open", "");
  const section = page.locator("#material-texture");
  await expect(section.getByRole("heading")).toBeInViewport();
  const card = section.locator("iframe").contentFrame().locator("article");
  await card.focus();
  await expect(card).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await expect(page.getByRole("link", { name: /View code/i })).toHaveCount(0);
  await page.getByRole("tab", { name: "Code" }).click();
  await pickOption(page, "Source file", "material-texture.html");
  await expect(page.getByRole("tab", { name: "Code" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("region", { name: "material-texture.html", exact: true })).toBeVisible();
  await page.getByRole("tab", { name: "Preview" }).click();
  await expect(section.getByRole("heading")).toBeVisible();
});

test("the glass folder bookmark leads to the combined collection", async ({ page }) => {
  await page.goto("components/glass-folder/");
  await expect(page).toHaveURL("components/folders/");
  await expect(page.getByRole("heading", { name: "Folders", exact: true })).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Component navigation" });
  for (const name of ["Glass folder", "Film folders", "Tech Mono Straight", "Tech Mono Folder", "Material Texture"]) {
    await nav.getByRole("searchbox").fill(name);
    await expect(nav.getByRole("link", { name: "Folders", exact: true })).toBeVisible();
  }
});

test("the breadcrumb follows the current page and links to its parents", async ({ page }) => {
  const trail = page.getByRole("navigation", { name: "Breadcrumb" });
  const current = trail.locator('[aria-current="page"]');
  await page.goto("components/mark-jellyfish/");
  await expect(current).toHaveText("Jellyfish mark");
  await expect(trail.getByRole("link")).toHaveText(["Components", "Marks"]);
  await trail.getByRole("link", { name: "Marks" }).click();
  await expect(page).toHaveURL(/\/components\/marks\/#mark-jellyfish$/);
  await expect(current).toHaveText("Marks");
  await page.goBack();
  await expect(current).toHaveText("Jellyfish mark");
  await trail.getByRole("link", { name: "Components" }).click();
  await expect(current).toHaveText("Components");
  await expect(page.getByRole("banner").getByRole("link", { name: "CLI & MCP" })).toHaveCount(0);
  await page.getByRole("navigation", { name: "Component navigation" }).getByRole("link", { name: "CLI & MCP" }).click();
  await expect(current).toHaveText("CLI & MCP");
  await trail.getByRole("link", { name: "Docs" }).click();
  await expect(current).toHaveText("Docs");
});

test("the shutter fills its preview and the header has both support actions", async ({ page }) => {
  await page.goto("components/shop-shutter/");
  const mast = page.getByRole("navigation", { name: "Main navigation" });
  const actions = mast.locator(".mast-actions");
  const repo = "https://github.com/kaushal07wick/freeui";
  const star = actions.getByRole("link", { name: "Star if u like it on GitHub" });
  await expect(star.getByText("Star if u like it", { exact: true })).toBeVisible();
  await expect(actions.locator("a, button")).toHaveCount(2);
  await expect(star).toHaveAttribute("href", repo);
  const starIcon = star.locator(".octicon-star");
  const cup = actions.getByRole("link", { name: "Buy me a coffee" }).locator("svg");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(starIcon).toHaveCSS("animation-name", "star-glint");
  await expect(cup).toHaveCSS("animation-name", "cup-tip");
  const coffeeArt = actions.locator(".coffee-art");
  expect(await coffeeArt.evaluate(icon => getComputedStyle(icon, "::before").animationName)).toBe("coffee-pour");
  expect(await coffeeArt.evaluate(icon => parseFloat(getComputedStyle(icon, "::before").height) <= icon.clientHeight)).toBe(true);
  await expect(cup.locator(".cup-steam")).toHaveCSS("animation-name", "steam-rise");
  const delay = (icon: Element) => parseFloat(getComputedStyle(icon).animationDelay);
  expect(await cup.evaluate(delay)).toBeGreaterThan(await starIcon.evaluate(delay));
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(starIcon).toBeVisible();
  await expect(star.locator(".star-glyph")).toHaveCSS("animation-name", "star-flare");
  await page.setViewportSize({ width: 1280, height: 720 });
  await star.hover();
  await expect(starIcon).not.toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(starIcon).toHaveCSS("transform", "none");
  await expect(starIcon).toHaveCSS("animation-name", "none");
  await expect(cup).toHaveCSS("animation-name", "none");
  await expect(cup.locator(".cup-steam")).toHaveCSS("animation-name", "none");
  await expect(star.locator(".star-glyph")).toHaveCSS("animation-name", "none");
  expect(await coffeeArt.evaluate(icon => getComputedStyle(icon, "::before").content)).toBe("none");
  await expect(actions.getByRole("link", { name: "Buy me a coffee" })).toHaveAttribute("href", process.env.PUBLIC_BUY_ME_A_COFFEE_URL || "https://buymeacoffee.com/kaushalc64h");
  for (const [width, height] of [[320, 720], [844, 390], [1920, 995]]) {
    await page.setViewportSize({ width, height });
    await expect(mast.getByRole("navigation", { name: "Breadcrumb" }).getByText("Shop shutter")).toBeInViewport({ ratio: 1 });
    const stage = page.locator(".detail-stage");
    expect(await stage.locator(".fu-shop").boundingBox()).toEqual(await stage.boundingBox());
    await expect(stage).toBeInViewport({ ratio: 1 });
    await expect(star).toBeInViewport({ ratio: 1 });
    await expect(actions.getByLabel("Buy me a coffee")).toBeInViewport({ ratio: 1 });
  }
  await page.route(repo, route => route.fulfill({ body: "FreeUI on GitHub" }));
  await star.click();
  await expect(page).toHaveURL(repo);
});

test("Replay restarts animated examples and respects the selected variant", async ({ page }) => {
  await page.goto("components/shop-shutter/");
  const replay = page.getByRole("button", { name: "Replay" });
  const handle = page.locator(".detail-stage").getByRole("button");
  await replay.click();
  await expect(handle).toHaveAccessibleName("Close shutter");
  const first = await handle.elementHandle();
  await replay.click();
  await expect.poll(() => first!.evaluate(el => el.isConnected)).toBe(false);
  await expect(handle).toHaveAccessibleName("Close shutter");
  const index = page.getByRole("navigation", { name: "Component navigation" });
  await page.getByRole("group", { name: "Example" }).getByRole("button", { name: "Gallery" }).click();
  await replay.click();
  await expect(handle).toHaveAccessibleName("Close shutter");
  await index.getByRole("link", { name: "Connection badge", exact: true }).click();
  await expect(replay).toHaveCount(0);
});

test("clicking the header logo opens the overview without either shutter", async ({ page }) => {
  const mast = page.getByRole("navigation", { name: "Main navigation" });
  const logo = mast.getByRole("link", { name: "FreeUI home" }).locator("img");
  for (const path of ["./", "components/shop-shutter/", "guides/installation/", "components/"]) {
    await page.goto(path);
    if (path === "./") await page.getByRole("button", { name: "Show components" }).click();
    if (path === "components/shop-shutter/") await page.getByRole("searchbox").fill("shutter");
    await logo.click();
    await expect(page).toHaveURL(/\/components\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Component library");
    await expect(page.locator(".fu-shop, .shop-entrance")).toHaveCount(0);
    await expect(page.getByRole("searchbox")).toHaveValue("");
  }
  const entries = page.getByRole("list", { name: "Catalog entries" });
  await expect(entries.getByRole("link")).toHaveText([...componentNames].sort((a, b) => a.localeCompare(b, "en")));
  const featured = page.getByRole("region", { name: "Featured previews" });
  for (const name of ["Sand footer", "Vinyl player"]) {
    const destination = await entries.getByRole("link", { name, exact: true }).getAttribute("href");
    await expect(featured.getByRole("link", { name: "Preview " + name })).toHaveAttribute("href", destination!);
  }
  await entries.getByRole("link", { name: "Shop shutter", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Shop shutter");
  await expect(page.getByRole("button", { name: "Lift shutter" })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Component library");
});

test("the clipboard action writes the requested text and reports failure", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => {
      if (sessionStorage.getItem("blocked")) throw new Error("Clipboard unavailable");
      sessionStorage.setItem("copied", text);
    }}});
  });
  await page.goto("components/shop-shutter/");
  await page.getByRole("tab", { name: "Code" }).click();
  const copy = page.locator(".source-actions").getByRole("button").first();
  await copy.click();
  await expect(copy).toHaveText("Copied");
  expect(await page.evaluate(() => sessionStorage.getItem("copied"))).toBe(readFileSync("packages/react/src/components/ShopShutter.tsx", "utf8"));
  await page.evaluate(() => sessionStorage.setItem("blocked", "1"));
  await copy.click();
  await expect(copy.getByText("Copy unavailable")).toBeVisible();
  await page.evaluate(() => sessionStorage.removeItem("blocked"));

  await page.goto("components/tea-timer/");
  await page.getByRole("tab", { name: "Code" }).click();
  await pickOption(page, "Source file", "script.js");
  await page.getByRole("button", { name: "Copy file" }).click();
  const script = readFileSync("apps/docs/public/lab/tea-timer/script.js", "utf8");
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toBe(script);

  await page.goto("guides/installation/");
  const command = await page.locator("pre code").first().innerText();
  await page.getByRole("button", { name: "Copy command" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toBe(command);
  await page.evaluate(() => sessionStorage.setItem("blocked", "1"));
  await page.getByRole("button", { name: "Copy example" }).click();
  await expect(page.getByRole("button", { name: "Copy unavailable" })).toBeVisible();
});

test("Copy component produces runnable HTML with scripts and embedded artwork", async ({ page, context }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      write: async ([item]: ClipboardItem[]) => { Object.assign(window, { copied: await (await item.getType("text/plain")).text() }); },
      writeText: async (value: string) => { Object.assign(window, { copied: value }); },
    } });
  });
  const paste = await context.newPage();
  await paste.emulateMedia({ reducedMotion: "reduce" });
  await paste.route(/^https?:/, route => route.abort());
  for (const slug of ["folders", "stamps", "tea-timer"]) {
    await page.goto("components/" + slug + "/");
    await page.getByRole("tab", { name: "Code" }).click();
    if (slug === "folders") {
      await pickOption(page, "Source file", "glass.html");
      await pickOption(page, "Source file", /\.css$/);
    }
    await page.getByRole("button", { name: "Copy component" }).click();
    await expect(page.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
    const html = await page.evaluate(() => (window as Window & { copied: string }).copied);
    expect(html).toContain("MIT License");
    await paste.goto("about:blank");
    await paste.setContent(html);
    await expect(paste.locator('link[rel="stylesheet"], script[src], img:not([src^="data:"])')).toHaveCount(0);
    await expect(paste.locator("style")).toHaveCount(1);
    if (slug === "folders") {
      await paste.getByRole("button", { name: "Files" }).press("Space");
      await expect(paste.getByRole("button", { name: "Files" })).toHaveAttribute("aria-pressed", "true");
    } else if (slug === "stamps") {
      await expect(paste.locator(".stamp img")).toHaveCount(3);
      expect(await paste.locator("img").evaluateAll(images => images.every(i => i.complete && i.naturalWidth > 0))).toBe(true);
      expect(html).toContain("data:font/ttf;base64,");
    } else {
      await paste.locator("#tea-start").click();
      await expect(paste.locator("#tea-start")).toHaveText("Pause timer");
    }
  }
  await paste.close();
});

test("Copy component includes React implementation, selected example, styles and shutter artwork", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => sessionStorage.setItem("copied", text) } });
  });
  await page.goto("components/shop-shutter/");
  await page.getByRole("group", { name: "Example" }).getByRole("button", { name: "Oracle" }).click();
  await page.getByRole("tab", { name: "Code" }).click();
  await page.getByRole("button", { name: "Copy component" }).click();
  await expect(page.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
  const app = await page.evaluate(() => sessionStorage.getItem("copied")!);
  expect(app).toContain(readFileSync("packages/react/src/components/ShopShutter.tsx", "utf8").trim());
  expect(app).toContain("<style>{styles}</style>");
  expect(app).toContain("export default function App()");
  expect(app).not.toContain('from "@kaushal1234/freeui"');
  expect(app).toContain("data:image/svg+xml;base64,");
  const result = ts.transpileModule(app, { fileName: "App.tsx", reportDiagnostics: true, compilerOptions: { jsx: ts.JsxEmit.ReactJSX } });
  expect(result.diagnostics).toEqual([]);
});

test("mobile navigation and source keep the viewport width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of ["./", "components/connection-badge/", "guides/installation/"]) {
    await page.goto(path);
    if (path === "./") await page.getByRole("button", { name: "Show components" }).click();
    await expect(page.locator("main h1")).toBeVisible();
    if (path === "components/connection-badge/") {
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const before = await page.evaluate(() => window.scrollY);
      await page.getByRole("button", { name: "Open sidebar" }).click();
      await expect(page.getByRole("searchbox")).toBeInViewport();
      expect(await page.evaluate(() => window.scrollY)).toBe(before);
      await page.getByRole("searchbox").fill("shuter");
      await page.getByRole("link", { name: "Shop shutter" }).click();
      await expect(page.getByRole("button", { name: "Open sidebar" })).toHaveAttribute("aria-expanded", "false");
      await page.getByRole("tab", { name: "Code" }).click();
      await expect(page.locator(".source-view")).toContainText("ShopShutter");
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});

test("long source files scroll inside the light code card with the file controls in reach", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const slug of ["shop-shutter", "folders"]) {
    await page.goto("components/" + slug + "/");
    await page.getByRole("tab", { name: "Code" }).click();
    await pickOption(page, "Source file", /\.css$/);
    const code = page.getByRole("region", { name: /\.css$/ });
    await expect(code.locator("pre")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await code.focus();
    await page.keyboard.press("End");
    await expect.poll(() => code.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    await expect(page.getByRole("combobox", { name: "Source file" })).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("button", { name: "Copy component" })).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
});

test("dragging coils individual slats around the roller and reveals the content", async ({ page }) => {
  await page.goto("components/shop-shutter/");
  const shop = page.locator(".detail-stage .fu-shop");
  const handle = shop.getByRole("button");
  const box = (await handle.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y - 65, { steps: 12 });
  const lifted = (await handle.boundingBox())!;
  expect(lifted.y).toBeCloseTo(box.y - 65, 0);
  const folded = await shop.locator(".fu-shop-slat").evaluateAll(slats => slats.some(slat => {
    const transform = new DOMMatrixReadOnly(getComputedStyle(slat).transform);
    return getComputedStyle(slat).visibility === "visible" && Math.abs(transform.m23) > .1;
  }));
  expect(folded).toBe(true);
  await page.mouse.up();
  await expect(handle).toHaveAttribute("aria-expanded", "true");
  await expect(shop.locator(".fu-shop-content")).not.toHaveAttribute("inert", "");
  await handle.focus();
  await page.keyboard.press("Space");
  await expect(handle).toHaveAttribute("aria-expanded", "false");
});

test("a moving shutter reverses from its current position and lands with the handle attached", async ({ page }) => {
  await page.goto("components/shop-shutter/");
  const shop = page.locator(".detail-stage .fu-shop");
  const handle = shop.getByRole("button");
  await handle.focus();
  const handleTop = () => handle.evaluate(el => el.getBoundingClientRect().top);
  const closed = await handleTop();
  const time = new Date("2026-01-01T12:00:00Z");
  await page.clock.install({ time });
  await page.clock.pauseAt(new Date(time.getTime() + 1000));
  await page.keyboard.press("Enter");
  await page.clock.runFor(160);
  const turning = await handleTop();
  expect(turning).toBeLessThan(closed - 20);
  await page.keyboard.press("Enter");
  expect(await handleTop()).toBeCloseTo(turning, 1);
  await page.clock.runFor(96);
  expect(await handleTop()).toBeGreaterThan(turning);
  await page.clock.runFor(600);
  expect(await handleTop()).toBeCloseTo(closed, 1);
  await expect(shop.locator(".fu-shop-content")).toHaveAttribute("inert", "");
  await page.keyboard.press("Space");
  await page.clock.runFor(800);
  await expect(handle).toHaveAccessibleName("Close shutter");
  const frame = (await shop.boundingBox())!;
  const dock = (await handle.boundingBox())!;
  const hem = (await shop.locator(".fu-shop-slat").last().boundingBox())!;
  // offsetHeight rounds the shutter travel to the nearest CSS pixel.
  expect(Math.abs(dock.y - frame.y)).toBeLessThanOrEqual(0.5);
  expect(dock.y + dock.height).toBeLessThanOrEqual(hem.y + hem.height);
  await page.keyboard.press("Enter");
  await page.clock.runFor(800);
  expect(await handleTop()).toBeCloseTo(closed, 1);
});

test("the entrance eases into the lift and settles before handing focus to the catalog", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  const entrance = page.getByRole("dialog");
  const handle = entrance.getByRole("button", { name: "Show components" });
  await handle.focus();
  const door = entrance.locator(".fu-shop-door");
  const lift = () => door.evaluate(el => -el.getBoundingClientRect().top / el.clientHeight);
  const time = new Date("2026-01-01T12:00:00Z");
  await page.clock.install({ time });
  await page.clock.pauseAt(new Date(time.getTime() + 1000));
  await page.keyboard.press("Enter");
  await page.clock.runFor(220);
  const early = await lift();
  expect(early).toBeGreaterThan(0);
  expect(early).toBeLessThan(.18);
  await page.clock.runFor(240);
  const middle = await lift();
  expect(middle).toBeGreaterThan(.4);
  expect(middle).toBeLessThan(.65);
  await page.clock.runFor(240);
  expect(await lift()).toBeGreaterThan(.85);
  await page.clock.runFor(350);
  await expect(entrance).toBeHidden();
  await expect(page.locator("#library-title")).toBeFocused();
});

test("scrolling down lifts the entrance and hands scrolling back to the catalog", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const entrance = page.getByRole("dialog", { name: "FreeUI shop entrance" });
  await expect(entrance.getByRole("heading", { level: 1 })).toBeFocused();
  const shop = entrance.locator(".fu-shop");
  for (const gesture of [{ deltaY: -100 }, { deltaX: 120, deltaY: 5 }, { ctrlKey: true, deltaY: 60 }]) {
    await shop.dispatchEvent("wheel", gesture);
    await expect(entrance).toBeVisible();
  }
  await shop.hover({ position: { x: 80, y: 80 } });
  await page.mouse.wheel(0, 120);
  await expect(entrance).toBeHidden();
  await expect(page.locator("#library-title")).toBeFocused();
  await page.locator("#library-title").hover();
  await page.mouse.wheel(0, 350);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});

test("reduced motion opens the entrance immediately and direct catalog links bypass it", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.getByRole("button", { name: "Show components" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0, { timeout: 500 });
  await page.goto("components/");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("Oracle preserves the original enamel in the playground and full-screen entrance", async ({ page }) => {
  await page.goto("components/shop-shutter/");
  const example = page.getByRole("group", { name: "Example" });
  const slat = page.locator(".detail-stage .fu-shop-slat").first();
  await example.getByRole("button", { name: "Halftone", exact: true }).click();
  await expect(slat).toHaveCSS("background-image", /shutter-halftone\.svg/);
  await example.getByRole("button", { name: "Oracle", exact: true }).click();
  await expect(slat).toHaveCSS("background-image", /shutter-enamel\.svg/);
  await page.getByRole("link", { name: "Open Oracle full screen" }).click();
  const entrance = page.getByRole("dialog", { name: "FreeUI shop entrance" });
  await expect(entrance.locator(".fu-shop-slat").first()).toHaveCSS("background-image", /shutter-enamel\.svg/);
  await entrance.getByRole("button", { name: "Lift to enter" }).click();
  await expect(entrance).toBeHidden();
});

test("shutter slats keep their narrow pitch when the entrance is resized", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("./");
  const slats = page.locator(".shop-entrance .fu-shop-slat");
  const pitch = () => slats.first().evaluate(row => row.getBoundingClientRect().height);
  await expect.poll(pitch).toBeLessThan(20);
  const tallCount = await slats.count();
  await page.setViewportSize({ width: 790, height: 510 });
  await expect.poll(() => slats.count()).toBeLessThan(tallCount);
  expect(await pitch()).toBeGreaterThan(15);
  expect(await pitch()).toBeLessThan(20);
  const caption = page.getByRole("heading", { name: "This shutter is a component, too." });
  const before = (await caption.boundingBox())!;
  const button = (await page.getByRole("button", { name: "Show components" }).boundingBox())!;
  const x = button.x + button.width / 2;
  const y = button.y + button.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y - 80, { steps: 8 });
  expect((await caption.boundingBox())!.y).toBeCloseTo(before.y - 80, 0);
  await page.mouse.up();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
