import { test, expect } from "@playwright/test";

test("visitors can filter, search, and reset the catalog", async ({ page }) => {
  await page.goto("./");
  const entrance = page.getByRole("dialog", { name: "FreeUI shop entrance" });
  await expect(entrance.getByRole("heading", { name: "This shutter is a component, too." })).toBeVisible();
  await entrance.getByRole("button", { name: "Show components" }).focus();
  await page.keyboard.press("Enter");
  await expect(entrance).toBeHidden();
  await expect(page.getByRole("heading", { name: "Component library" })).toBeFocused();
  const rocker = page.getByRole("switch", { name: "Power" });
  await rocker.focus();
  await page.keyboard.press("Space");
  await expect(rocker).not.toBeChecked();
  await page.getByRole("button", { name: "Feedback", exact: true }).click();
  await expect(page.locator(".tile:visible")).toHaveCount(2);
  await page.keyboard.press("/");
  const search = page.getByRole("searchbox");
  await expect(search).toBeFocused();
  await search.fill("unknown");
  await expect(page.getByText("No matching components.")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".tile:visible")).toHaveCount(10);
});

test("every gallery entry has a copyable implementation, CSS, and changing usage", async ({ page }) => {
  await page.goto("components/");
  const links = await page.locator(".tile-link").evaluateAll(nodes => nodes.map(node => (node as HTMLAnchorElement).href));
  expect(links).toHaveLength(10);
  for (const href of links) {
    await page.goto(href);
    const example = page.getByRole("combobox", { name: "Example" });
    const usage = page.locator(".playground pre");
    const initial = await usage.innerText();
    await example.selectOption({ index: 1 });
    await expect(usage).not.toHaveText(initial);
    const files = page.locator(".code-file");
    await expect(files).toHaveCount(2);
    for (const file of await files.all()) {
      await file.locator("summary").click();
      await expect(file.locator("pre")).not.toBeEmpty();
    }
  }
});

test("the clipboard action writes the requested text and reports failure", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => {
      if (sessionStorage.getItem("blocked")) throw new Error("Clipboard unavailable");
      sessionStorage.setItem("copied", text);
    }}});
  });
  await page.goto("components/copy-button/");
  const stage = page.locator(".detail-stage");
  await stage.getByRole("button").click();
  await expect(stage.getByRole("button")).toHaveText("Copied");
  expect(await page.evaluate(() => sessionStorage.getItem("copied"))).toBe("Hello from FreeUI");
  await page.evaluate(() => sessionStorage.setItem("blocked", "1"));
  await stage.getByRole("button").click();
  await expect(stage.getByRole("button")).toHaveText("Copy unavailable");
});

test("mobile navigation and source keep the viewport width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of ["./", "components/rocker-switch/", "guides/installation/"]) {
    await page.goto(path);
    if (path === "./") await page.getByRole("button", { name: "Show components" }).click();
    await expect(page.locator("main h1")).toBeVisible();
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
  expect(dock.y).toBeCloseTo(frame.y, 0);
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
  await page.getByRole("link", { name: "Oracle", exact: true }).click();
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
