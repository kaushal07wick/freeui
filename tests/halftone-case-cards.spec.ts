import { expect, test } from "@playwright/test";

test("case cards tilt with the pointer, reset, and respect reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("lab/halftone-case-cards/index.html");
  const card = page.locator(".case-card").first();
  const wrapper = page.locator(".case").first();
  await card.hover({ position: { x: 20, y: 20 } });
  await expect(card).not.toHaveCSS("transform", "none");
  await expect(card.locator("img")).not.toHaveCSS("transform", "none");
  expect(await wrapper.evaluate(el => parseFloat(el.style.getPropertyValue("--x")))).toBeLessThan(0);
  const box = await wrapper.boundingBox();
  await page.mouse.move(box!.x + box!.width - 20, box!.y + 20);
  expect(await wrapper.evaluate(el => parseFloat(el.style.getPropertyValue("--x")))).toBeGreaterThan(0);
  await page.mouse.move(1, 1);
  await expect(card).toHaveCSS("transform", "none");
  await page.keyboard.press("Tab");
  await expect(card).toBeFocused();
  await expect(card).toHaveCSS("outline-style", "solid");

  await card.hover();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(card).toHaveCSS("transform", "none");
  await expect(card.locator("img")).toHaveCSS("transform", "none");
});

test("narrow screens show the three linked stories in one column", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 700 });
  await page.goto("lab/halftone-case-cards/index.html");
  const links = page.getByRole("link");
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("href", "https://orionedge.ai/cases.html");
    expect(await link.locator("img").evaluate(image => image.naturalWidth)).toBe(1080);
  }
  const first = await links.nth(0).boundingBox();
  const second = await links.nth(1).boundingBox();
  expect(second!.y).toBeGreaterThanOrEqual(first!.y + first!.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});
