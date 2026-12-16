import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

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
  await expect(links).toHaveText(["Rocker switch", "Level meter", "Shop shutter"]);
  const sections = index.getByRole("list");
  await expect(sections).toHaveCount(3);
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
  await expect(links).toHaveText(["Rocker switch", "Level meter", "Shop shutter"]);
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
  await expect(index.locator("a .octicon")).toHaveCount(3);
  const footer = page.locator("#component-rail footer");
  for (const name of ["Documentation", "Contribute", "MIT license"]) {
    const link = footer.getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("title", name);
    await expect(link).toHaveText("");
    await expect(link.locator("svg")).toHaveCount(1);
  }
  expect((await footer.boundingBox())!.height).toBeLessThanOrEqual(44);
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

test("every component shows its package files and the selected usage example", async ({ page }) => {
  await page.goto("components/");
  const directory = page.getByRole("navigation", { name: "Component navigation" });
  const links = await directory.getByRole("list").getByRole("link").evaluateAll(nodes => nodes.map(node => (node as HTMLAnchorElement).href));
  expect(links).toHaveLength(3);
  for (const href of links) {
    await page.goto(href);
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
    const example = page.getByRole("combobox", { name: "Example" });
    const initial = await source.innerText();
    await example.selectOption({ index: 1 });
    await expect(source).toContainText("export default function Example()");
    await expect(source).not.toHaveText(initial);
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
    await page.getByLabel("Example").selectOption(choice);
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
  await page.getByLabel("Example").selectOption("Off");
  await replay.click();
  await expect(page.getByRole("switch")).toBeChecked();
  await page.getByLabel("Example").selectOption("Disabled");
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
  await expect(overview.getByRole("link")).toHaveText(["Level meter", "Rocker switch", "Shop shutter"]);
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
  const copy = page.locator(".source-tools").getByRole("button");
  await copy.click();
  await expect(copy).toHaveText("Copied");
  expect(await page.evaluate(() => sessionStorage.getItem("copied"))).toBe(readFileSync("packages/react/src/components/LevelMeter.tsx", "utf8"));

  await page.goto("guides/installation/");
  const command = await page.locator("pre code").first().innerText();
  await page.getByRole("button", { name: "Copy command" }).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copied"))).toBe(command);
  await page.evaluate(() => sessionStorage.setItem("blocked", "1"));
  await page.getByRole("button", { name: "Copy example" }).click();
  await expect(page.getByRole("button", { name: "Copy unavailable" })).toBeVisible();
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
  const example = page.getByRole("combobox", { name: "Example" });
  const slat = page.locator(".detail-stage .fu-shop-slat").first();
  await example.selectOption("Halftone");
  await expect(slat).toHaveCSS("background-image", /shutter-halftone\.svg/);
  await example.selectOption("Oracle");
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
