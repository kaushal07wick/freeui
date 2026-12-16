import { expect, test } from "@playwright/test";

test("Mac mini catch replays from the drop and rests when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("lab/mac-mini-hand/index.html");
  const device = page.locator(".catch-device");
  await expect(device).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "Replay" }).press("Enter");
  await expect(device).toHaveCSS("opacity", "0");
  await expect(device).toHaveCSS("opacity", "1");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("button", { name: "Replay" })).toBeHidden();
  const transform = await device.evaluate(el => getComputedStyle(el).transform);
  await page.mouse.move(10, 40);
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  expect(await device.evaluate(el => getComputedStyle(el).transform)).toBe(transform);
});
