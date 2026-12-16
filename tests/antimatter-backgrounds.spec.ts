import { expect, test } from "@playwright/test";
import { designCollections } from "../apps/docs/src/examples/design-collections";

test("each Antimatter background fills the viewport and has its own source download", async ({ page, request }) => {
  await page.setViewportSize({ width: 320, height: 610 });
  for (const background of designCollections.filter(item => item.category === "Backgrounds")) {
    await page.goto("components/" + background.slug + "/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(background.name);
    const frame = page.frameLocator("iframe[title]");
    const art = frame.getByRole("img", { name: background.name + " background" });
    await expect(art).toBeVisible();
    expect(await art.evaluate(el => {
      const { width, height } = el.getBoundingClientRect();
      const view = el.ownerDocument.defaultView!;
      return width === view.innerWidth && height === view.innerHeight;
    })).toBe(true);
    const download = await request.get("downloads/" + background.slug + ".zip");
    expect(download.ok()).toBe(true);
    expect((await download.body()).subarray(0, 2).toString()).toBe("PK");
  }
});
