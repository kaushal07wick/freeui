import { test, expect } from "@playwright/test";

test("Control sidebar selects nested pages, switches themes and collapses to a named rail", async ({ page }) => {
  await page.setViewportSize({ width: 920, height: 510 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("lab/control-sidebar/index.html");
  const rail = page.getByRole("complementary", { name: "Control sidebar" });
  await expect(rail).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await page.getByRole("link", { name: "Albums", exact: true }).click();
  await expect(page.getByRole("link", { name: "Albums", exact: true })).toHaveAttribute("aria-current", "page");
  const more = page.getByRole("button", { name: "More", exact: true });
  await more.click();
  await page.getByRole("link", { name: "Keywords" }).click();
  await expect(page).toHaveURL(/#keywords$/);
  await expect(more).toHaveAttribute("data-selected", "");
  await page.goBack();
  await expect(page.getByRole("link", { name: "Albums", exact: true })).toHaveAttribute("aria-current", "page");

  await more.click();
  const theme = page.getByRole("button", { name: "Dark theme" });
  await theme.press("Enter");
  await expect(rail).toHaveCSS("background-color", "rgb(8, 8, 10)");
  await theme.press("Escape");
  await expect(more).toBeFocused();
  await page.getByRole("button", { name: "Collapse sidebar" }).press("Enter");
  await expect(rail).toHaveCSS("width", "64px");
  await page.getByRole("link", { name: "Albums", exact: true }).focus();
  await expect(rail.locator(".cs-tip")).toHaveText("Albums");
  await expect(rail.locator(".cs-tip")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(rail.locator(".cs-tip")).toBeHidden();
});

test("Control sidebar works in a narrow viewport and responds to an edge drag", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 285 });
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  await page.goto("lab/control-sidebar/index.html#selects");
  await page.getByRole("button", { name: "Collapse sidebar" }).press("Enter");
  const handle = page.getByRole("button", { name: "Expand sidebar" });
  const box = (await handle.boundingBox())!;
  await page.mouse.move(box.x + 10, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + 45, box.y + 20, { steps: 5 });
  await page.mouse.up();
  await expect(page.getByRole("button", { name: "Collapse sidebar" })).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "Selects", exact: true })).toHaveAttribute("aria-current", "page");
  const nav = page.getByRole("navigation");
  await expect(nav.getByRole("link")).toHaveCount(8);
  expect(await nav.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  await nav.getByRole("link", { name: "Exports", exact: true }).click();
  await expect(nav.getByRole("link", { name: "Exports", exact: true })).toHaveAttribute("aria-current", "page");
  await page.getByRole("button", { name: "More", exact: true }).click();
  await page.getByRole("button", { name: "Dark theme" }).click();
  await expect(page.locator(".control-sidebar")).toHaveAttribute("data-theme", "light");
});
