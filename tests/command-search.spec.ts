import { expect, test } from "@playwright/test";

test("both palettes filter, navigate, dismiss and reopen in one catalog entry", async ({ page }) => {
  await page.goto("components/command-search/");
  const variants = page.getByRole("group", { name: "Example" });
  const frame = page.frameLocator('iframe[title="Command search"]');
  for (const variant of ["Control", "Skynet"]) {
    await variants.getByRole("button", { name: variant }).click();
    const dialog = frame.getByRole("dialog");
    const input = dialog.getByRole("combobox");
    await input.click();
    const first = await dialog.getByRole("option").first().getAttribute("data-title");
    const second = dialog.getByRole("option").nth(1);
    const title = await second.getAttribute("data-title");
    await input.press("ArrowDown");
    await expect(second).toHaveAttribute("aria-selected", "true");
    await input.press("Enter");
    await expect(dialog).toBeHidden();
    await expect(frame.locator("[data-search-status]")).toContainText(title!);
    await expect(frame.locator("[data-search-open]")).toBeFocused();
    await frame.locator("[data-search-open]").press("Control+k");
    await input.fill("no-match-63822");
    await expect(dialog.getByRole("option")).toHaveCount(0);
    await expect(dialog.locator("[data-search-empty]")).toBeVisible();
    await input.fill(first!);
    await expect(dialog.getByRole("option").first()).toHaveAttribute("data-title", first!);
    await input.press("Escape");
    await expect(dialog).toBeHidden();
  }
});

test("Skynet copies as an offline file with working details and keyboard controls", async ({ page, browser }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: (text: string) => { Object.assign(window, { copiedPalette: text }); },
    } });
  });
  await page.goto("components/command-search/");
  await page.getByRole("group", { name: "Example" }).getByRole("button", { name: "Skynet" }).click();
  await page.getByRole("tab", { name: "Code" }).click();
  await page.getByRole("button", { name: "Copy component" }).click();
  const read = () => page.evaluate(() => (window as Window & { copiedPalette?: string }).copiedPalette);
  await expect.poll(read).toContain("Search Skynet");
  const offline = await browser.newPage({ viewport: { width: 360, height: 650 } });
  try {
    await offline.route(/^https?:/, route => route.abort());
    await offline.setContent((await read())!);
    const input = offline.getByRole("combobox");
    await input.fill("ridge.onnx");
    const row = offline.getByRole("option", { selected: true });
    await expect(row).toHaveAttribute("data-preview", "ridge");
    await expect(offline.locator('[data-search-preview="ridge"]')).toBeVisible();
    await expect(offline.locator("[data-search-preview]:visible")).toHaveCount(1);
    await offline.locator("[data-search-clear]").click();
    await expect(input).toHaveValue("");
    await expect(input).toBeFocused();
    await input.press("ArrowUp");
    await expect(offline.locator("[data-search-preview]:visible")).toHaveCount(1);
    await offline.locator("[data-search-submit]").click();
    await expect(offline.getByRole("dialog")).toBeHidden();
    expect(await offline.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally { await offline.close(); }
});
