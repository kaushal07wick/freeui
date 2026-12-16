import { expect, test } from "@playwright/test";

test("the copied vinyl player plays, pauses, and seeks without a network connection", async ({page, context}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {
    value: {writeText: (text: string) => { Object.assign(window, {copiedPlayer: text}); }},
  }));
  await page.goto("components/vinyl-player/");
  await page.getByRole("tab", {name: "Code"}).click();
  await page.getByRole("button", {name: "Copy component"}).click();
  const copied = await page.waitForFunction(() => (window as Window & {copiedPlayer?: string}).copiedPlayer);
  const offline = await context.newPage();
  await offline.route(/^https?:/, route => route.abort());
  await offline.setViewportSize({width: 320, height: 680});
  await offline.setContent(await copied.jsonValue() as string);

  const audio = offline.locator("audio");
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentSrc.startsWith("data:audio/mpeg;base64,"))).toBe(true);
  await offline.getByRole("button", {name: /^Play\b/i}).press("Enter");
  const time = () => audio.evaluate((el: HTMLAudioElement) => el.currentTime);
  await expect.poll(time).toBeGreaterThan(0);
  await offline.getByRole("button", {name: /^Pause\b/i}).press("Enter");
  await expect(audio).toHaveJSProperty("paused", true);
  const before = await time();
  await offline.getByRole("slider", {name: /seek/i}).press("ArrowRight");
  await expect.poll(time).toBeGreaterThan(before);
  // A disc at 45 degrees has the widest transformed bounding box.
  await offline.locator(".record").evaluate(el => { el.getAnimations()[0].currentTime = 625; });
  expect(await offline.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
