import { expect, test } from "@playwright/test";

test("the robot uses its poster for reduced motion and loads its scene only when needed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const sceneRequests: string[] = [];
  page.on("request", request => {
    if (/\.(mjs|splinecode|wasm)$/.test(request.url())) sceneRequests.push(request.url());
  });
  await page.goto("lab/cursor-robot/index.html");
  const poster = page.getByRole("img", { name: /chrome robot/i });
  await expect(poster).toBeVisible();
  await expect(page.locator("canvas")).toBeHidden();
  expect(sceneRequests).toHaveLength(0);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(() => sceneRequests.some(url => url.endsWith("spline.mjs"))).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(poster).toBeVisible();
  await expect(page.locator("canvas")).toBeHidden();
});

test("Copy component includes the working robot rig and renderer offline", async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      write: async ([item]: ClipboardItem[]) => { Object.assign(window, { copied: await (await item.getType("text/plain")).text() }); },
      writeText: async (copied: string) => { Object.assign(window, { copied }); },
    } });
  });

  await page.goto("components/cursor-robot/");
  await page.getByRole("tab", { name: "Code" }).click();
  await page.getByRole("button", { name: "Copy component" }).click();
  const html = await (await page.waitForFunction(() => (window as Window & { copied: string }).copied)).jsonValue();
  const paste = await context.newPage();
  await paste.emulateMedia({ reducedMotion: "no-preference" });
  const externalRequests: string[] = [];
  await paste.route(/^https?:/, route => { externalRequests.push(route.request().url()); return route.abort(); });
  await paste.setContent(html);
  const canvas = paste.locator("canvas");
  for (const attr of ["data-runtime", "data-wasm", "data-scene"]) {
    expect(await canvas.evaluate((el, key) => el.getAttribute(key)?.startsWith("data:"), attr)).toBe(true);
  }
  const webgl = await paste.evaluate(() => !!document.createElement("canvas").getContext("webgl2"));
  if (webgl) {
    await expect(canvas).toBeVisible({ timeout: 15000 });
    await canvas.press("ArrowRight");
    await expect(canvas).toBeFocused();
    await paste.emulateMedia({ reducedMotion: "reduce" });
    await expect(canvas).toBeHidden();
  }
  await expect(paste.getByRole("img", { name: /chrome robot/i })).toBeVisible();
  expect(externalRequests).toEqual([]);
});
