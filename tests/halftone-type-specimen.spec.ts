import { expect, test } from "@playwright/test";

test("the halftone specimen previews typed text and sizes on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("lab/halftone-type-specimen/index.html");
  const sample = page.locator("#sample");
  const input = page.getByRole("textbox", { name: "Sample text" });
  const size = page.getByRole("combobox", { name: "Type size" });

  await expect(page.getByRole("definition")).toHaveCount(4);
  const typed = "<b>Transmission</b>";
  await input.fill(typed);
  await expect(sample).toHaveText(typed);
  await size.selectOption("176px");
  await expect(sample).toHaveCSS("font-size", "176px");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await size.selectOption("auto");
  await expect(sample).not.toHaveCSS("font-size", "176px");

  await page.emulateMedia({ forcedColors: "active" });
  await expect(sample).toHaveCSS("background-image", "none");
  await expect(sample).not.toHaveCSS("color", "rgba(0, 0, 0, 0)");
});
