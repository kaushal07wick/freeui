import { expect, test, type Page } from "@playwright/test";

const boardUrl = "lab/departures-board/index.html";

function pixels(page: Page, index: number) {
  return page.locator("#departure-board canvas").nth(index).evaluate(canvas =>
    (canvas as HTMLCanvasElement).toDataURL(),
  );
}

test("dot-matrix letters reveal, roll on advance, and retain steady glyphs", async ({ page }) => {
  const time = new Date("2026-05-01T08:00:00Z");
  await page.clock.install({ time });
  await page.clock.pauseAt(new Date(time.getTime() + 1000));
  await page.goto(boardUrl);
  const board = page.getByRole("img", { name: /08:45, ASGARD/ });
  await expect(board).toBeVisible();
  const firstFrame = await pixels(page, 0);
  await page.clock.runFor(160);
  const rolling = await pixels(page, 0);
  await page.clock.runFor(750);
  const steady = await pixels(page, 0);
  expect(firstFrame).not.toBe(rolling);
  expect(rolling).not.toBe(steady);
  const timeBefore = await pixels(page, 4);
  const cityBefore = await pixels(page, 5);
  const platformBefore = await pixels(page, 12);

  const next = page.getByRole("button", { name: "Show next departures" });
  await next.dispatchEvent("click");
  await page.clock.runFor(320);
  expect(await pixels(page, 0)).toBe(steady);
  const timeInMotion = await pixels(page, 4);
  const cityInMotion = await pixels(page, 5);
  const platformInMotion = await pixels(page, 12);
  expect(timeInMotion).not.toBe(timeBefore);
  expect(cityInMotion).not.toBe(cityBefore);
  expect(platformInMotion).not.toBe(platformBefore);
  await page.clock.runFor(690);
  expect(await pixels(page, 4)).not.toBe(timeInMotion);
  expect(await pixels(page, 5)).not.toBe(cityInMotion);
  expect(await pixels(page, 12)).not.toBe(platformInMotion);
  await expect(page.getByRole("status")).toContainText("08:52, WAKANDA, platform 6");

  await page.clock.runFor(9300);
  await expect(page.getByRole("img")).toHaveAccessibleName(/09:05, WANO, platform 4/);
  // Timed refreshes stay available to read without interrupting a screen reader.
  await expect(page.getByRole("status")).toContainText("08:52, WAKANDA");
  await next.dispatchEvent("click");
  await next.dispatchEvent("click");
  await page.clock.runFor(800);
  await expect(page.getByRole("img")).toHaveAccessibleName(/08:52, WAKANDA, platform 6/);
  expect(await pixels(page, 0)).toBe(steady);
});

test("reduced-motion updates are immediate and the board fits a narrow screen", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(boardUrl);
  await expect(page.getByRole("img")).toHaveAccessibleName(/ASGARD/);
  await page.getByRole("button", { name: "Show next departures" }).press("Enter");
  const after = await pixels(page, 12);
  await page.clock.runFor(10000);
  await expect(page.getByRole("img")).toHaveAccessibleName(/08:52, WAKANDA, platform 6/);
  expect(await pixels(page, 12)).toBe(after);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
