import { expect, test } from "@playwright/test";
import { nativeCatalog } from "../apps/docs/src/examples/native-catalog";
import { reactCatalog } from "../apps/docs/src/examples/react-catalog";

test("every catalog entry has a downloadable recording and share artwork", async ({ request }) => {
  for (const { slug } of [...nativeCatalog, ...reactCatalog]) {
    for (const [ext, mime] of [["mp4", "video/mp4"], ["webp", "image/webp"]]) {
      const asset = await request.head("previews/" + slug + "." + ext);
      expect(asset.status(), slug + "." + ext).toBe(200);
      expect(asset.headers()["content-type"]).toContain(mime);
      expect(Number(asset.headers()["content-length"])).toBeGreaterThan(100);
    }
  }
});

test("a recording is opt-in and its poster matches the component share card", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("components/shop-shutter/");
  const recording = page.locator("details.recording");
  const video = recording.locator("video");
  await expect(video).toBeHidden();
  expect(await video.evaluate(node => node.autoplay)).toBe(false);
  expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toMatch(/\/previews\/shop-shutter\.webp$/);
  await recording.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("poster", /\/previews\/shop-shutter\.webp$/);
  await expect(recording.getByRole("link", { name: "Download MP4" })).toHaveAttribute("href", /\/previews\/shop-shutter\.mp4$/);
  await page.keyboard.press("Enter");
  await expect(video).toBeHidden();
  expect(await video.evaluate(node => node.paused)).toBe(true);
});
