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

test("both former stamp pages open the same album, with the original tiger in its own source file", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {value: {
    writeText: (html: string) => { (window as Window & { copiedStamp?: string }).copiedStamp = html; }
  }}));
  await page.setViewportSize({ width: 360, height: 650 });
  for (const slug of ["aviation-stamps", "project-stamps"]) {
    await page.goto("components/" + slug + "/");
    await expect(page.getByRole("heading", { level: 1, name: "Stamps", exact: true })).toBeVisible();
    await expect(page).toHaveURL(/\/components\/stamps\/$/);
  }
  const album = page.frameLocator(".detail-stage iframe");
  const tiger = album.getByRole("img", { name: /tiger among peonies/i });
  await expect(tiger).toBeInViewport();
  await expect.poll(() => tiger.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBe(900);
  expect(await tiger.evaluate(img => img.ownerDocument.documentElement.scrollWidth <= img.ownerDocument.documentElement.clientWidth)).toBe(true);
  for (const [name, file, image] of [
    ["Full bleed", "full-bleed.html", "tiger-peonies.webp"],
    ["Classic", "classic.html", "f22-flight-dither.webp"],
    ["Experimental", "experimental.html", "sr71-flight-dither.webp"]
  ]) {
    await album.getByRole("link", { name, exact: true }).press("Enter");
    await expect(page.getByRole("tab", { name: "Code" })).toBeFocused();
    await expect(page.getByRole("combobox", { name: "Source file" })).toHaveText(file);
    await expect(page.locator(".source-view")).toContainText("images/" + image);
    await page.getByRole("button", {name:"Copy component"}).click();
    await expect(page.getByRole("button", {name:"Copied", exact:true})).toBeVisible();
    expect(await page.evaluate(() => {
      const html = (window as Window & { copiedStamp: string }).copiedStamp;
      return new DOMParser().parseFromString(html, "text/html").querySelectorAll('figure.stamp img[src^="data:image/webp"]').length;
    })).toBe(1);
    await page.getByRole("tab", { name: "Preview" }).click();
  }
});

test("stamp artwork stays still while the full-bleed scene note rises on hover or focus", async ({ page }) => {
  await page.goto("lab/stamps/index.html");
  const tiger = page.locator(".stamp-tiger");
  await expect(tiger.locator("strong")).toHaveText("Tiger of Wano");
  await expect(tiger.locator("p")).toHaveCSS("opacity", "0");
  for (const stamp of await page.locator("figure.stamp").all()) {
    await stamp.hover();
    await expect(stamp).toHaveCSS("transform", "none");
    if (await stamp.locator("figcaption p").count()) await expect(stamp.locator("p")).toHaveCSS("opacity", "1");
  }
  await page.goto("lab/stamps/full-bleed.html");
  await page.mouse.move(0, 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("Tab");
  await expect(tiger).toBeFocused();
  await expect(tiger.locator("p")).toHaveCSS("opacity", "1");
  await expect(tiger.locator("p")).toHaveCSS("transition-duration", "0s");
});

test("the sand bookmark opens the standalone background", async ({ page }) => {
  await page.goto("components/cinema-footers/#sand-footer");
  await expect(page).toHaveURL("components/sand-footer/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sand footer");
  await expect(page.frameLocator(".detail-stage iframe").locator("footer")).toBeVisible();
});

test("sand can be raked with keys and pointer movement and respects reduced motion", async ({ page }) => {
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
  const navigation = footer.getByRole("navigation", { name: "Film collections" });
  await expect(navigation.getByRole("link")).toHaveText(["Marvel", "Transformers", "Jujutsu Kaisen", "One Piece"]);
  const firstLink = navigation.getByRole("link").first();
  await page.keyboard.press("Tab");
  await expect(firstLink).toBeFocused();
  for (const link of await navigation.getByRole("link").all()) {
    await expect(link).toHaveAttribute("href", /^https:\/\//);
    await expect(link).toBeInViewport();
  }
  const viewport = page.viewportSize()!;
  expect(await footer.boundingBox()).toEqual({ x: 0, y: 0, ...viewport });
  expect(await footer.locator(".footer-art").boundingBox()).toEqual({ x: 0, y: 0, ...viewport });
  const canvas = footer.locator("canvas");
  await expect(footer).toHaveAttribute("data-sand-effect", /ready|static/);
  if (await footer.getAttribute("data-sand-effect") === "ready") {
    for (let i = 0; i < 4; i++) await page.keyboard.press("Tab");
    const rake = footer.getByRole("button", { name: /Rake sand/ });
    await expect(rake).toBeFocused();
    await page.keyboard.press("Space");
    for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowDown");
    for (let i = 0; i < 6; i++) await page.keyboard.press("ArrowRight");
    await expect(page.locator("html")).toHaveAttribute("data-grains", /^[1-9]\d*$/);
    await page.reload();
    await expect(footer).toHaveAttribute("data-sand-effect", "ready");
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
  await expect(footer.locator(".sand-rake")).toBeHidden();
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
  for (const slug of ["sand-footer", "paper-textures", "glyph-scramble-footer"]) {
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
      await expect(offline.getByRole("navigation", { name: "Film index" }).getByRole("link")).toHaveCount(3);
      await expect(offline.locator("footer, canvas, svg, img")).toHaveCount(0);
      expect(await offline.locator("style").textContent()).toContain("data:font/woff2");
    }
    if (slug === "paper-textures") {
      expect(await offline.locator(".tx-dither").evaluate(el => getComputedStyle(el).backgroundImage)).toContain("data:image/png");
    }
    expect(requests).toEqual([]);
    await offline.close();
  }
});
