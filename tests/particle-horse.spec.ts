import { expect, test } from "@playwright/test";
import { unzipSync, strFromU8 } from "fflate";

test("a keyboard rider can catch a star, finish, restart and exit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 600 });
  await page.clock.install();
  await page.goto("lab/particle-horse/index.html");
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 1000)));
  await page.locator("canvas").focus();
  await page.keyboard.press("Space");
  await expect(page.getByRole("button", { name: "Jump" })).toBeVisible();
  await page.clock.runFor(1200);
  await page.keyboard.press("ArrowUp");
  await page.clock.runFor(450);
  await expect(page.locator("#score")).toHaveText("1 / 6 stars");
  await page.clock.runFor(10500);
  await expect(page.getByRole("status")).toContainText("Ride complete.");
  await page.getByRole("button", { name: "Ride again" }).press("Enter");
  await expect(page.locator("#score")).toHaveText("0 / 6 stars");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Ride again" })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("the horse ships its runnable sources and license through the ZIP and registry", async ({ request }) => {
  const zipResponse = await request.get("downloads/particle-horse.zip");
  expect(zipResponse.ok()).toBe(true);
  const files = unzipSync(await zipResponse.body());
  const registry = await (await request.get("r/particle-horse.json")).json();
  for (const name of ["index.html", "script.js", "style.css", "README.md", "FreeUI-LICENSE.txt"]) {
    const entry = registry.files.find((file: {target: string}) => file.target === "~/public/freeui/particle-horse/" + name);
    expect(entry.content).toBe(strFromU8(files[name]));
  }
});
