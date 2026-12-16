import { expect, test } from "@playwright/test";

test("the storm follows the pointer, branches on sustained hover, and stops on exit", async ({ page }) => {
  await page.clock.install();
  await page.goto("lab/halftone-storm-cloud/index.html");
  const cloud = page.getByRole("button", { name: "Strike lightning from the halftone cloud" });
  const channel = cloud.locator(".storm-channel");
  await expect(channel).not.toHaveAttribute("d", /./);
  const box = (await cloud.boundingBox())!;
  await page.mouse.move(box.x + box.width * .8, box.y + box.height * .9);
  await page.clock.runFor(520);
  await expect(channel).toHaveAttribute("d", / L960,810$/);
  await page.clock.runFor(4100);
  expect((await cloud.locator(".storm-forks").getAttribute("d"))!.split("M").length - 1).toBe(4);
  await page.mouse.move(0, 0);
  const finalShape = await channel.getAttribute("d");
  await page.clock.runFor(2200);
  await expect(channel).toHaveAttribute("d", finalShape!);
  await expect(cloud.locator(".storm-discharge")).toHaveCSS("opacity", "0");
});

test("a touch or keyboard strike works with reduced motion and offline artwork", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, hasTouch: true, reducedMotion: "reduce", viewport: { width: 360, height: 700 } });
  try {
    const page = await context.newPage();
    await page.goto("lab/halftone-storm-cloud/index.html");
    const cloud = page.getByRole("button", { name: "Strike lightning from the halftone cloud" });
    expect(await cloud.locator("img").evaluate(async img => { await img.decode(); return img.naturalWidth; })).toBe(1200);
    await context.setOffline(true);
    await page.clock.install();
    await cloud.hover();
    await page.clock.runFor(1800);
    await expect(cloud.locator(".storm-channel")).not.toHaveAttribute("d", /./);
    await cloud.tap();
    await expect(cloud.locator(".storm-channel")).toHaveAttribute("d", /^M/);
    await expect(cloud.locator(".storm-charge")).toBeHidden();
    await page.clock.runFor(1200);
    await cloud.press("Space");
    await expect(cloud.locator(".storm-channel")).toHaveAttribute("d", /L710,843$/);
  } finally { await context.close(); }
});
