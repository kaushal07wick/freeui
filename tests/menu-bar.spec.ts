import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { strFromU8, unzipSync } from "fflate";

test("menu bar preview, source ZIP and registry ship the Design Lab component", async ({ page, request }) => {
  await page.goto("components/menu-bar/");
  await expect(page.getByRole("heading", { name: "Menu bar", exact: true })).toBeVisible();
  const frame = page.frameLocator('iframe[title="Menu bar"]');
  await frame.locator("#network").click();
  await frame.locator("#networks button").last().click();
  await expect(frame.locator("#connection")).toHaveText("Hotspot");

  const source = readFileSync("design-lab/menu-bar-preview/index.html", "utf8");
  const zip = await request.get("downloads/menu-bar.zip");
  expect(zip.ok()).toBeTruthy();
  expect(strFromU8(unzipSync(await zip.body())["index.html"])).toBe(source);
  const item = await request.get("r/menu-bar.json");
  expect(item.ok()).toBeTruthy();
  expect((await item.json()).files).toContainEqual(expect.objectContaining({
    target: "~/public/freeui/menu-bar/index.html", content: source,
  }));
});
