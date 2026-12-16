import { expect, test } from "@playwright/test";

const url = "lab/halftone-wordmark-footer/index.html";

test("pointer and keyboard disturb the dots, which settle back into the wordmark", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(url);
  const art = page.getByRole("button", { name: "Ripple the grand line wordmark" });
  await expect(art).toBeEnabled();
  await page.evaluate(() => document.fonts.ready);
  const canvas = art.locator("canvas");
  const snapshot = () => canvas.evaluate(el => el.toDataURL());
  const resting = await snapshot();

  await art.hover({ position: { x: 640, y: 180 } });
  await expect.poll(snapshot).not.toBe(resting);
  await page.mouse.move(0, 0);
  await expect.poll(snapshot).toBe(resting);

  await art.focus();
  await page.keyboard.press("Enter");
  await expect.poll(snapshot).not.toBe(resting);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(art).toBeDisabled();
  await expect.poll(snapshot).toBe(resting);
});

test("touch ripples, mobile directory and back-to-top link work", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 360, height: 740 }, hasTouch: true });
  try {
    await page.goto(url);
    await expect(page.getByRole("navigation")).toHaveCount(6);
    await expect(page.getByRole("link", { name: "Sailing log" })).toHaveAttribute("href", "https://en.wikipedia.org/wiki/One_Piece");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
    const art = page.getByRole("button", { name: "Ripple the grand line wordmark" });
    await art.scrollIntoViewIfNeeded();
    const snapshot = () => art.locator("canvas").evaluate(el => el.toDataURL());
    await expect(art).toBeEnabled();
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const resting = await snapshot();
    await art.tap();
    await expect.poll(snapshot).not.toBe(resting);
    await page.getByRole("link", { name: "Back to top" }).click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  } finally {
    await page.close();
  }
});
