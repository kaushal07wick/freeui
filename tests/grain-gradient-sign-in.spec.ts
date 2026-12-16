import { expect, test } from "@playwright/test";

test("the copied grain sign-in works offline with reduced motion and a local-only form", async ({ page, context }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: (html: string) => { document.documentElement.dataset.copied = html; },
    } });
  });
  await page.goto("components/grain-gradient-sign-in/");
  await page.getByRole("tab", { name: "Code" }).click();
  await page.getByRole("button", { name: "Copy component" }).click();
  const copy = await page.waitForFunction(() => document.documentElement.dataset.copied);
  const offline = await context.newPage();
  const requests: string[] = [];
  await offline.route(/^https?:/, route => { requests.push(route.request().url()); return route.abort(); });
  await offline.emulateMedia({ reducedMotion: "reduce" });
  await offline.setViewportSize({ width: 390, height: 844 });
  await offline.setContent(await copy.jsonValue() as string);
  await expect(offline.locator(".grain-art")).toHaveCSS("background-image", /data:image\/webp/);
  await expect(offline.locator("canvas")).toHaveCount(0);
  expect(await offline.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  const submit = offline.getByRole("button", { name: "Sign in" });
  await submit.click();
  await expect(offline.getByLabel("Username")).toBeFocused();
  await offline.getByLabel("Username").fill("guest");
  await offline.getByLabel("Password").fill("example");
  await submit.click();
  await expect(offline.getByRole("status")).toHaveText("Demo complete.");
  await expect(offline.getByLabel("Password")).toHaveValue("");
  expect(requests).toEqual([]);
});
