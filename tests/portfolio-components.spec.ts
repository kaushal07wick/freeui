import { expect, test } from "@playwright/test";
import { strFromU8, unzipSync } from "fflate";

test("six paper finishes are available individually and in the source archive", async ({ page, request }) => {
  await page.goto("lab/paper-textures/");
  const samples = page.locator(".sample");
  await expect(samples).toHaveCount(6);
  const archive = await request.get("downloads/paper-textures.zip");
  expect(archive.ok()).toBe(true);
  const files = unzipSync(await archive.body());
  for (const slug of ["dither", "engraved", "pinstripe", "film", "grain", "speckle"]) {
    expect(strFromU8(files[slug + ".html"])).toContain("tx-" + slug);
    const image = await samples.and(page.locator(".tx-" + slug)).evaluate(
      (tile, name) => getComputedStyle(tile, name === "grain" ? "::before" : null).backgroundImage, slug,
    );
    expect(image).not.toBe("none");
  }
  for (const path of strFromU8(files["style.css"]).matchAll(/url\(["']?(assets\/[^)"']+)/g)) {
    expect(files[path[1]]?.length).toBeGreaterThan(0);
  }
});

test("all seven project stamps open the matching art and restore keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 650 });
  await page.goto("lab/project-stamps/");
  const cards = page.locator(".project-card");
  await expect(cards).toHaveCount(7);
  for (const card of await cards.all()) {
    const name = await card.locator("h3").innerText();
    await card.focus();
    await card.press("Enter");
    const dialog = page.getByRole("dialog", { name });
    await expect(dialog).toBeVisible();
    const cover = dialog.locator(".stamp-face img");
    await expect(cover).toHaveAttribute("src", (await card.locator(".stamp-face img").getAttribute("src"))!);
    await expect.poll(() => cover.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(dialog.getByRole("link").first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(card).toBeFocused();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("sand throws grains on pointer movement and respects reduced motion", async ({ page }) => {
  await page.addInitScript(() => {
    if (typeof WebGLRenderingContext === "undefined") return;
    const draw = WebGLRenderingContext.prototype.drawArrays;
    WebGLRenderingContext.prototype.drawArrays = function (mode, first, count) {
      if (mode === this.POINTS && count) document.documentElement.dataset.grains = String(count);
      draw.call(this, mode, first, count);
    };
  });
  await page.goto("lab/sand-footer/");
  const footer = page.locator("footer");
  const canvas = footer.locator("canvas");
  await expect(footer).toHaveAttribute("data-sand-effect", /ready|static/);
  if (await footer.getAttribute("data-sand-effect") === "ready") {
    const bounds = (await canvas.boundingBox())!;
    await page.mouse.move(bounds.x + bounds.width * .54, bounds.y + bounds.height * .8);
    await page.mouse.move(bounds.x + bounds.width * .68, bounds.y + bounds.height * .8, { steps: 12 });
    await expect(page.locator("html")).toHaveAttribute("data-grains", /^[1-9]\d*$/);
  } else {
    await expect(canvas).toBeHidden();
  }
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  await expect(footer).toHaveAttribute("data-scene-running", "false");
  await expect(canvas).toBeHidden();
  await expect(footer.locator(".hero-night")).toHaveCSS("opacity", "1");
  expect(await footer.locator(".hero-night").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
});

test("sand retains its terrain artwork when WebGL is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      return type === "webgl" ? null : Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  await page.goto("lab/sand-footer/");
  await expect(page.locator("footer")).toHaveAttribute("data-sand-effect", "static");
  await expect(page.locator("canvas")).toBeHidden();
  await expect(page.locator(".hero-day")).toBeVisible();
});

test("the copied examples carry their artwork offline", async ({ page, context }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {value: {
      writeText: (html: string) => { Object.assign(window, { copiedExample: html }); },
    }});
  });
  for (const slug of ["sand-footer", "project-stamps", "paper-textures", "glyph-scramble-footer"]) {
    await page.goto("components/" + slug + "/");
    await page.getByRole("tab", { name: "Code" }).click();
    await page.getByRole("button", { name: "Copy component" }).click();
    const copy = await page.waitForFunction(() => (window as Window & { copiedExample?: string }).copiedExample);
    const offline = await context.newPage();
    const requests: string[] = [];
    await offline.route(/^https?:/, route => { requests.push(route.request().url()); return route.abort(); });
    await offline.emulateMedia({ reducedMotion: "reduce" });
    await offline.setContent(await copy.jsonValue() as string);
    for (const img of await offline.locator("img").all()) {
      await img.evaluate(async element => { const image = element as HTMLImageElement; image.loading = "eager"; await image.decode(); });
    }
    if (slug === "glyph-scramble-footer") {
      await expect(offline.getByRole("navigation", { name: "Footer" }).getByRole("link")).toHaveCount(17);
      await expect.poll(() => offline.locator("canvas").evaluate(el => el.width)).toBeGreaterThan(300);
      expect(await offline.locator("style").textContent()).toContain("data:font/woff2");
    }
    if (slug === "paper-textures") {
      expect(await offline.locator(".tx-dither").evaluate(el => getComputedStyle(el).backgroundImage)).toContain("data:image/png");
    }
    expect(requests).toEqual([]);
    await offline.close();
  }
});
