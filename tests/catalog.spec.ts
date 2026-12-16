import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { createRequire } from "node:module";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { unzipSync } from "fflate";
import ts from "typescript";
import { test, expect, type Page } from "@playwright/test";

const componentNames = [
  "Aviation stamps", "Folders", "Pixel story card", "Project stamps",
  "Activity skyline", "Conversion column chart", "Customer dot matrix", "Payments funnel chart", "Portfolio range chart", "Product segmented bar chart",
  "Retention step chart", "Support ticket bubble chart", "Task progress fill chart", "Transaction dot matrix", "User activity column chart",
  "Recessed inset", "Rocker switch", "User chip", "Connection badge", "Level meter", "Upload HUD", "Cinema footers", "Cobalt glass sign-in", "Glyph scramble links", "Liquid glass sidebar", "Paper textures", "Sand footer", "Shop shutter",
  "Cursor robot", "Departures board", "Device blueprint", "Rain window", "Receipt printer", "Tea timer", "Turntable", "VU recorder",
];

const sidebarChartNames: Record<string, string> = {
  "Conversion column chart": "Conversion columns",
  "Payments funnel chart": "Payments funnel",
  "Portfolio range chart": "Portfolio range",
  "Product segmented bar chart": "Product bar segments",
  "Retention step chart": "Retention step line",
  "Support ticket bubble chart": "Support bubbles",
  "Task progress fill chart": "Task progress fills",
  "User activity column chart": "User activity columns",
};
const sidebarNames = componentNames.map(name => sidebarChartNames[name] ?? name);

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
  await expect(links).toHaveText(sidebarNames);
  const sections = index.getByRole("list");
  await expect(sections).toHaveCount(6);
  for (const section of await sections.all()) {
    const names = await section.getByRole("link").allTextContents();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "en")));
  }
  await expect(index.getByRole("combobox")).toHaveCount(0);
  await expect(index.getByRole("link", { name: "Back to component overview" })).toHaveCount(0);
  await expect(index.getByRole("heading", { name: "Components", exact: true })).toHaveCount(0);
  await links.first().focus();
  await page.keyboard.press("/");
  const search = index.getByRole("searchbox");
  await expect(search).toBeFocused();
  await search.fill("unknown");
  await expect(index.getByText("No matching components.")).toBeVisible();
  await index.getByRole("button", { name: "Clear search" }).click();
  await expect(links).toHaveText(sidebarNames);
  for (const query of ["Product bar segments", "Product segmented bar chart"]) {
    await search.fill(query);
    await expect(links.first()).toHaveText("Product bar segments");
    await expect(links.first()).toHaveAttribute("title", "Product segmented bar chart");
  }
  await search.fill("charts");
  for (const name of ["Customer dot matrix", "Transaction dot matrix"]) {
    await expect(index.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await search.fill("rokr swtch");
  await expect(links).toHaveText(["Rocker switch"]);
  await links.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rocker switch");
  await expect(links).toHaveAttribute("aria-current", "page");
  await expect(search).toHaveValue("rokr swtch");
  const rocker = page.getByRole("switch", { name: "Power" });
  await rocker.focus();
  await page.keyboard.press("Space");
  await expect(rocker).not.toBeChecked();
});

test("the sidebar marks the current component on navigation and Back", async ({ page }) => {
  await page.goto("components/");
  const index = page.getByRole("navigation", { name: "Component navigation" });
  const meter = index.getByRole("link", { name: "Level meter" });
  const rocker = index.getByRole("link", { name: "Rocker switch" });
  await meter.click();
  await expect(page.locator("#component-rail")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(meter).toHaveCSS("background-color", "rgb(237, 237, 238)");
  await rocker.hover();
  await expect(rocker).toHaveCSS("background-color", "rgb(247, 247, 247)");
  await rocker.click();
  await expect(rocker).toHaveAttribute("aria-current", "page");
  await page.goBack();
  await expect(meter).toHaveAttribute("aria-current", "page");
  await expect(meter).toHaveCSS("background-color", "rgb(237, 237, 238)");
  expect(await meter.evaluate(el => getComputedStyle(el, "::after").content)).toBe("none");
  await expect(index.locator('a svg[fill="currentColor"][aria-hidden="true"]')).toHaveCount(sidebarNames.length);
  const chartGlyphs = await index.getByRole("list", { name: "Charts" }).locator("svg").evaluateAll(icons => icons.map(icon => icon.innerHTML));
  expect(new Set(chartGlyphs).size).toBe(chartGlyphs.length);
  const footer = page.locator("#component-rail footer");
  for (const name of ["Documentation", "Contribute", "MIT license"]) {
    const link = footer.getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("title", name);
    await expect(link).toHaveText("");
    await expect(link.locator('svg[fill="currentColor"][aria-hidden="true"]')).toHaveCount(1);
  }
  expect((await footer.boundingBox())!.height).toBeLessThanOrEqual(44);
});

test("the component list scrolls without extending the page below the preview", async ({ page }) => {
  for (const viewport of [{ width: 1920, height: 1000 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto("components/paper-textures/");
    if (viewport.width === 390) await page.locator("#sidebar-toggle").click();
    const directory = page.locator("#component-directory");
    await directory.getByRole("link").last().scrollIntoViewIfNeeded();
    expect(await directory.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(viewport.height);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await page.getByRole("searchbox").fill("robot");
    const footer = page.locator("#component-rail footer");
    expect(await footer.evaluate(el => el.getBoundingClientRect().bottom)).toBeCloseTo(viewport.height, 0);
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
  await expect(page.locator("footer")).toHaveCount(1);
  await expect(rail.locator("footer")).toBeVisible();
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
  await gallery.getByRole("link", { name: "Level meter", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Level meter");
  await expect(rail).toBeHidden();
});

test("each React component shows its package files and the selected usage example", async ({ page }) => {
  for (const slug of ["rocker-switch", "level-meter", "shop-shutter"]) {
    await page.goto("components/" + slug + "/");
    await page.getByRole("tab", { name: "Preview" }).press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Code" })).toBeFocused();
    const file = page.getByRole("combobox", { name: "Source file" });
    const source = page.locator(".source-view");
    for (const extension of ["tsx", "css"]) {
      await file.selectOption(extension);
      const filename = await file.locator("option:checked").innerText();
      const original = readFileSync("packages/react/src/components/" + filename, "utf8");
      await expect(source).toHaveText(original);
    }
    await file.selectOption("usage");
    const example = page.getByRole("group", { name: "Example" });
    const initial = await source.innerText();
    await example.getByRole("button").nth(1).click();
    await expect(source).toContainText("export default function Example()");
    await expect(source).not.toHaveText(initial);
  }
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
      const pin = preview.getByRole("button", { name: "Save Fight Club" });
      await pin.press("Space");
      await expect(preview.getByRole("button", { name: "Added to watchlist" })).toHaveAttribute("aria-pressed", "true");
      await expect(preview.getByRole("button", { name: "Disabled" })).toBeDisabled();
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
    expect(renderToStaticMarkup(createElement(standalone.default))).toContain(slug === "connection-badge" ? "Unverified" : "Save Fight Club");
    if (slug === "connection-badge") expect(app).toContain("Copyright (c) 2020 Phosphor Icons");
    await page.getByRole("button", { name: "Copy prompt" }).click();
    await expect.poll(copied).toContain("collections/network-overview/controls");
  });
}

async function checkNativeSource(page: Page, slug: string, kind: string, filename: string) {
  await page.getByLabel("Source file").selectOption(kind);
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
  ["retention-step", "Fight Club return screenings", "#rsvg path", 1],
  ["transaction-dot-matrix", "Wasseypur ticket sales", ".dots .col", 15],
  ["customer-dot-matrix", "Paper Street attendance", ".dots .col", 15],
  ["conversion-columns", "Autobot auditions", ".cbars .cb", 4],
  ["product-segmented-bars", "Wakanda box office", ".pp .pr", 5],
  ["support-ticket-bubbles", "Autobot radio calls", ".bub .bb", 5],
  ["user-activity-columns", "Wasseypur audiences", ".cols .uc", 5],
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
    for (const [kind, file] of [["html", "index.html"], ["css", "style.css"], ["js", "script.js"]]) {
      await checkNativeSource(page, slug, kind, file);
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
        await select.selectOption({ index: 1 });
        await expect(select).toHaveValue((await select.locator("option").nth(1).textContent())!);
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
  { slug: "departures-board", control: "#next-trains", output: "#next-station", before: "Next: Wakanda · boarding in 19 min", after: "Next: Dhanbad · boarding in 19 min" },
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
    await checkNativeSource(page, slug, "html", "index.html");
    await checkNativeSource(page, slug, "css", "style.css");
    await checkNativeSource(page, slug, "js", "script.js");
    await checkDownload(page, slug);
  });
}

test("Glass opens from the keyboard and Replay inside the Folders collection", async ({ page, baseURL }) => {
  const slug = "folders";
  await page.goto("components/" + slug + "/");
  const iframe = page.locator(".detail-stage iframe");
  await expect(iframe).toHaveJSProperty("src", new URL("lab/folders/index.html", baseURL).href);
  const folder = iframe.contentFrame().getByRole("button", { name: "Files", exact: true });
  await expect(folder).toHaveAttribute("aria-pressed", "false");
  await folder.press("Space");
  await expect(folder).toHaveAttribute("aria-pressed", "true");
  await folder.click();
  await expect(folder).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("button", { name: "Replay" }).click();
  await expect(folder).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("tab", { name: "Code" }).click();
  await checkNativeSource(page, slug, "glass.html", "glass.html");
  await checkNativeSource(page, slug, "css", "style.css");
  await checkNativeSource(page, slug, "js", "script.js");
  await checkNativeSource(page, slug, "clean.html", "clean.html");
});

const artFamilies = [
  { slug: "aviation-stamps", art: "figure.stamp", files: [
    "f22-classic.html", "sr71-classic.html", "b2-classic.html",
    "f22-experimental.html", "sr71-experimental.html", "b2-experimental.html",
    "f22-full.html", "sr71-full.html", "b2-full.html",
  ] },
  { slug: "folders", art: "article, button.glass-folder", files: [
    "glass.html", "original.html", "folded-pocket.html", "clean.html",
  ] },
];

for (const { slug, files, art } of artFamilies) {
  test(slug + " opens with every design and offers each source file", async ({ page }) => {
    await page.goto("components/" + slug + "/");
    await expect(page.getByLabel("Example")).toHaveCount(0);
    const frame = page.frameLocator(".detail-stage iframe");
    await expect(frame.locator(art)).toHaveCount(files.length);
    if (slug === "aviation-stamps") {
      await expect(frame.locator("section h1")).toHaveText(["Classic", "Experimental", "Full bleed"]);
      for (const stamp of await frame.locator(art).all()) await expect(stamp).toBeInViewport({ ratio: 1 });
    } else {
      await page.getByRole("button", { name: "Replay" }).click();
      await expect(frame.locator("article[data-replay], .glass-folder[aria-pressed=true]")).toHaveCount(files.length);
    }
    await expect.poll(() => frame.locator("img").evaluateAll(images =>
      images.every(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)
    )).toBe(true);
    await page.getByRole("tab", { name: "Code" }).click();
    await checkNativeSource(page, slug, "html", "index.html");
    for (const file of files) await checkNativeSource(page, slug, file, file);
    const html = readdirSync(join("apps/docs/public/lab", slug)).filter(name => name.endsWith(".html"));
    expect(html.sort()).toEqual(["index.html", ...files].sort());
    await checkNativeSource(page, slug, "css", "style.css");
    await checkDownload(page, slug);
  });
}

test("the toolbar exposes available installs, copies a component prompt, and enters fullscreen", async ({ page, baseURL }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => sessionStorage.setItem("copied", text) } });
  });
  await page.goto("components/aviation-stamps/");
  const options = page.getByLabel("Installation options");
  await options.click();
  await expect(page.getByRole("link", { name: "Download source ZIP" })).toHaveJSProperty("href", new URL("downloads/aviation-stamps.zip", baseURL).href);
  await expect(page.getByLabel("Upcoming package options").getByRole("listitem")).toHaveText(["npm registry Coming soon", "npx CLI Coming soon"]);
  await options.press("Escape");
  await expect(page.getByLabel("Upcoming package options")).toBeHidden();
  await page.getByRole("tab", { name: "Code" }).click();
  await page.getByLabel("Source file").selectOption("sr71-full.html");
  await page.getByRole("button", { name: "Copy prompt" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toContain("sr71-full.html");
  const expand = page.getByRole("button", { name: "Open full screen" });
  await expand.click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.className)).toBe("playground");
  await page.getByRole("button", { name: "Exit full screen" }).click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement)).toBeNull();
  await page.goto("components/rocker-switch/");
  await options.click();
  await page.getByRole("button", { name: "Copy GitHub release install" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toContain("npm install https://github.com/kaushal07wick/freeui/releases/");
});

test("the default folder gallery keeps all four styles reachable on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto("components/folders/");
  const frame = page.frameLocator(".detail-stage iframe");
  await expect(frame.locator("figcaption")).toHaveText(["Glass", "Original", "Folded pocket", "Clean"]);
  const html = frame.locator("html");
  expect(await html.evaluate(el => el.scrollWidth)).toBe(await html.evaluate(el => el.clientWidth));
  const last = frame.locator("article").last();
  await last.focus();
  await expect(last).toBeFocused();
  await expect(last).toBeInViewport();
});

test("the glass folder bookmark leads to the combined collection", async ({ page }) => {
  await page.goto("components/glass-folder/");
  await expect(page).toHaveURL("components/folders/");
  await expect(page.getByRole("heading", { name: "Folders", exact: true })).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Component navigation" });
  for (const name of ["Glass folder", "Film folders", "Folded pocket"]) {
    await nav.getByRole("searchbox").fill(name);
    await expect(nav.getByRole("link", { name: "Folders", exact: true })).toBeVisible();
  }
});

test("the shutter fills its preview and the header has both support actions", async ({ page }) => {
  await page.goto("components/shop-shutter/");
  const mast = page.getByRole("navigation", { name: "Main navigation" });
  const actions = mast.locator(".mast-actions");
  const repo = "https://github.com/kaushal07wick/freeui";
  const star = actions.getByRole("link", { name: "Star on GitHub" });
  await expect(actions.locator("a, button")).toHaveCount(2);
  await expect(star).toHaveAttribute("href", repo);
  await expect(star.locator(".octicon-mark-github")).toHaveCSS("fill", "rgb(255, 255, 255)");
  const arrow = star.locator(".star-arrow svg");
  await star.hover();
  await expect(arrow).toHaveCSS("transform", "matrix(1, 0, 0, 1, 2, -2)");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(arrow).toHaveCSS("transform", "none");
  await expect(arrow).toHaveCSS("animation-name", "none");
  if (process.env.PUBLIC_BUY_ME_A_COFFEE_URL) {
    await expect(actions.getByRole("link", { name: "Buy me a coffee" })).toHaveAttribute("href", process.env.PUBLIC_BUY_ME_A_COFFEE_URL);
  } else {
    await expect(actions.getByRole("button", { name: "Buy me a coffee" })).toBeDisabled();
  }
  for (const [width, height] of [[320, 720], [844, 390], [1920, 995]]) {
    await page.setViewportSize({ width, height });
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

test("HTML examples work with their stylesheet outside React", async ({ page, context }) => {
  const plain = await context.newPage();
  for (const [slug, symbol, choice] of [["rocker-switch", "RockerSwitch", "Off"], ["level-meter", "LevelMeter", "Low"]]) {
    await page.goto("components/" + slug + "/");
    await page.getByRole("tab", { name: "Code" }).click();
    await page.getByLabel("Source file").selectOption("html");
    await page.getByRole("group", { name: "Example" }).getByRole("button", { name: choice, exact: true }).click();
    const html = await page.locator(".source-view code").textContent();
    const css = readFileSync("packages/react/src/components/" + symbol + ".css", "utf8");
    await plain.route("https://example.test/" + symbol + ".css", route => route.fulfill({ contentType: "text/css", body: css }));
    await plain.setContent('<base href="https://example.test/">' + html);
    if (slug === "rocker-switch") {
      const control = plain.getByRole("switch", { name: "Power" });
      await expect(plain.locator(".fu-rocker")).toHaveCSS("display", "inline-grid");
      await expect(control).not.toBeChecked();
      await control.press("Space");
      await expect(control).toBeChecked();
    } else {
      await expect(plain.getByRole("meter", { name: "Output" })).toHaveAttribute("aria-valuenow", "20");
      await expect(plain.locator(".fu-meter-bars")).toHaveCSS("display", "grid");
      await expect(plain.locator('[data-lit="true"]')).toHaveCount(4);
    }
  }
  await plain.close();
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
  await index.getByRole("link", { name: "Rocker switch" }).click();
  await replay.click();
  await expect(page.getByRole("switch")).not.toBeChecked();
  await page.getByRole("group", { name: "Example" }).getByRole("button", { name: "Off", exact: true }).click();
  await replay.click();
  await expect(page.getByRole("switch")).toBeChecked();
  await page.getByRole("group", { name: "Example" }).getByRole("button", { name: "Disabled", exact: true }).click();
  await expect(replay).toHaveCount(0);
  await index.getByRole("link", { name: "Level meter", exact: true }).click();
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
  const overview = page.getByRole("article");
  await expect(overview.getByRole("link")).toHaveText([...componentNames].sort((a, b) => a.localeCompare(b, "en")));
  await overview.getByRole("link", { name: /Shop shutter/ }).click();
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
  await page.goto("components/level-meter/");
  await page.getByRole("tab", { name: "Code" }).click();
  const copy = page.locator(".source-actions").getByRole("button").first();
  await copy.click();
  await expect(copy).toHaveText("Copied");
  expect(await page.evaluate(() => sessionStorage.getItem("copied"))).toBe(readFileSync("packages/react/src/components/LevelMeter.tsx", "utf8"));
  await page.evaluate(() => sessionStorage.setItem("blocked", "1"));
  await copy.click();
  await expect(copy.getByText("Copy unavailable")).toBeVisible();
  await page.evaluate(() => sessionStorage.removeItem("blocked"));

  await page.goto("components/tea-timer/");
  await page.getByRole("tab", { name: "Code" }).click();
  await page.getByLabel("Source file").selectOption("js");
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
  for (const slug of ["folders", "aviation-stamps", "tea-timer", "rocker-switch"]) {
    await page.goto("components/" + slug + "/");
    await page.getByRole("tab", { name: "Code" }).click();
    if (slug === "folders") {
      await page.getByLabel("Source file").selectOption("glass.html");
      await page.getByLabel("Source file").selectOption("css");
    }
    if (slug === "rocker-switch") await page.getByLabel("Source file").selectOption("html");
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
    } else if (slug === "aviation-stamps") {
      await expect(paste.locator(".stamp img")).toHaveCount(9);
      expect(await paste.locator("img").evaluateAll(images => images.every(i => i.complete && i.naturalWidth > 0))).toBe(true);
      expect(html).toContain("data:font/ttf;base64,");
    } else if (slug === "tea-timer") {
      await paste.locator("#tea-start").click();
      await expect(paste.locator("#tea-start")).toHaveText("Pause timer");
    } else {
      await expect(paste.getByRole("switch")).toBeChecked();
      await paste.getByRole("switch").press("Space");
      await expect(paste.getByRole("switch")).not.toBeChecked();
    }
  }
  await paste.close();
});

test("Copy component includes React implementation, selected example, styles and shutter artwork", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => sessionStorage.setItem("copied", text) } });
  });
  for (const [slug, symbol, choice] of [["rocker-switch", "RockerSwitch", "Off"], ["level-meter", "LevelMeter", "Low"], ["shop-shutter", "ShopShutter", "Oracle"]]) {
    await page.goto("components/" + slug + "/");
    await page.getByRole("group", { name: "Example" }).getByRole("button", { name: choice }).click();
    await page.getByRole("tab", { name: "Code" }).click();
    await page.getByRole("button", { name: "Copy component" }).click();
    await expect(page.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
    const app = await page.evaluate(() => sessionStorage.getItem("copied")!);
    expect(app).toContain(readFileSync("packages/react/src/components/" + symbol + ".tsx", "utf8").trim());
    expect(app).toContain("<style>{styles}</style>");
    expect(app).toContain("export default function App()");
    expect(app).not.toContain('from "@kaushal07wick/freeui"');
    if (slug === "shop-shutter") expect(app).toContain("data:image/svg+xml;base64,");
    const result = ts.transpileModule(app, { fileName: "App.tsx", reportDiagnostics: true, compilerOptions: { jsx: ts.JsxEmit.ReactJSX } });
    expect(result.diagnostics).toEqual([]);
  }
});

test("mobile navigation and source keep the viewport width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of ["./", "components/rocker-switch/", "guides/installation/"]) {
    await page.goto(path);
    if (path === "./") await page.getByRole("button", { name: "Show components" }).click();
    await expect(page.locator("main h1")).toBeVisible();
    if (path === "components/rocker-switch/") {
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
    await page.getByLabel("Source file").selectOption("css");
    const code = page.getByRole("region", { name: /\.css$/ });
    await expect(code.locator("pre")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await code.focus();
    await page.keyboard.press("End");
    await expect.poll(() => code.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    await expect(page.getByLabel("Source file")).toBeInViewport({ ratio: 1 });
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
