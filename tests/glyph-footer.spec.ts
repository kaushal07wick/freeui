import { expect, test } from "@playwright/test";

test("text and links work independently of a footer and respect reduced motion", async ({ page }) => {
  await page.goto("lab/glyph-scramble-footer/index.html");
  const heading = page.getByRole("heading", { name: "Film index" }).locator("span");
  await expect(heading).toHaveCSS("animation-name", "glyph-text-sweep");
  const first = page.getByRole("link", { name: "Marvel films" });
  const label = first.locator("span");
  await first.hover();
  await expect(label).not.toHaveText("Marvel films");
  await expect(first).toHaveAccessibleName("Marvel films");
  await expect.poll(() => first.evaluate(el => getComputedStyle(el, "::before").width)).toBe("8px");
  await expect(label).toHaveText("Marvel films");
  const next = page.getByRole("link", { name: "Transformers" });
  await next.focus();
  await expect(next.locator("span")).not.toHaveText("Transformers");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(heading).toHaveCSS("animation-name", "none");
  await expect(next.locator("span")).toHaveText("Transformers");
  await page.setViewportSize({ width: 320, height: 640 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
