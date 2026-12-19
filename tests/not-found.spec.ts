import { expect, test } from "@playwright/test";

test("nested missing addresses serve a branded 404 with working keyboard navigation", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 680 } });
  try {
    const missing = new URL("components/unknown/missing/", baseURL);
    const response = await page.goto(missing.href);
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle("Page not found · FreeUI");
    await expect(page.getByRole("heading", { name: "404. Page not found." })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const docs = page.getByRole("link", { name: "Read the docs" });
    expect(await docs.evaluate(el => (el as HTMLAnchorElement).href)).toBe(new URL("guides/installation/", baseURL).href);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Browse components" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new URL("components/", baseURL).href);
  } finally { await page.close(); }
});
