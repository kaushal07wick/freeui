import { expect, test } from "@playwright/test";

test("Search modal opens linked studio entries and supports keyboard search in either theme", async ({ page }) => {
  await page.goto("components/search-modal/");
  const frame = page.frameLocator('iframe[title="Search modal"]');
  const dialog = frame.getByRole("dialog");
  const input = dialog.getByRole("combobox");
  await dialog.getByRole("button", { name: "Dark theme" }).click();
  await expect(frame.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(dialog.getByRole("option")).toHaveCount(6);
  await input.press("ArrowDown");
  await expect(dialog.getByRole("option", { selected: true })).toHaveAttribute("data-preview", "shape-of-type");
  await input.fill("no matching record");
  await expect(dialog.locator("[data-search-empty]")).toBeVisible();
  await input.fill("harbours");
  await input.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(frame.getByRole("heading", { name: "Coastal Almanac" })).toBeVisible();
  await frame.getByRole("link", { name: "Mara Vale" }).click();
  await expect(frame.getByRole("heading", { name: "Mara Vale" })).toBeVisible();
  await frame.getByRole("button", { name: "Light theme" }).click();
  await expect(frame.locator("html")).toHaveAttribute("data-theme", "light");
  await frame.locator("[data-search-open]").press("Control+k");
  await expect(input).toBeFocused();
  await input.press("Escape");
  await expect(frame.locator("[data-search-open]")).toBeFocused();
});

test("Bi-search modal with detail copies offline with browsable results, saved takes and cue export", async ({ page, browser }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {
    value: { writeText: (html: string) => { document.documentElement.dataset.copy = html; } },
  }));
  await page.goto("components/bi-search-modal-with-detail/");
  const frame = page.frameLocator('iframe[title="Bi-search modal with detail"]');
  await expect(frame.getByRole("option")).toHaveCount(6);
  await page.getByRole("tab", { name: "Code" }).click();
  await page.getByRole("button", { name: "Copy component" }).click();
  const copied = await page.waitForFunction(() => document.documentElement.dataset.copy);
  const offline = await browser.newPage({ viewport: { width: 360, height: 650 }, colorScheme: "light" });
  try {
    const external: string[] = [];
    await offline.route(/^https?:/, route => { external.push(route.request().url()); return route.abort(); });
    await offline.setContent(await copied.jsonValue() as string);
    const dialog = offline.getByRole("dialog");
    const input = dialog.getByRole("combobox");
    await dialog.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(offline.locator("html")).toHaveAttribute("data-theme", "dark");
    await input.press("ArrowDown");
    await expect(dialog.locator("[data-search-preview]:visible")).toHaveAttribute("data-search-preview", "weather-vane");
    await input.fill("door chime");
    await expect(dialog.getByRole("option")).toHaveCount(1);
    await expect(dialog.locator("[data-search-preview]:visible")).toHaveAttribute("data-search-preview", "night-platform");
    await dialog.locator("[data-search-submit]").click();
    await expect(dialog).toBeHidden();
    await expect(offline.getByRole("heading", { name: "Last train at platform four" })).toBeVisible();
    const save = offline.locator("#save");
    await save.click();
    await expect(save).toHaveAttribute("aria-pressed", "true");
    const download = offline.getByRole("link", { name: /Download cues/ });
    await expect(download).toHaveAttribute("download", "night-platform-cues.csv");
    expect(decodeURIComponent(await download.getAttribute("href") || "")).toContain('"1:47","Door chime"');
    await offline.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(offline.locator("html")).toHaveAttribute("data-theme", "light");
    expect(await offline.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(external).toEqual([]);
  } finally { await offline.close(); }
});
