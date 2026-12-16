import { expect, test, type Locator } from "@playwright/test";

async function expectInsideViewport(menu: Locator) {
  await expect(menu).toBeVisible();
  const bounds = await menu.evaluate(el => {
    const rect = el.getBoundingClientRect();
    return [rect.left, rect.top, innerWidth - rect.right, innerHeight - rect.bottom];
  });
  expect(Math.min(...bounds)).toBeGreaterThanOrEqual(7);
}

test("the source picker fits above an edge trigger and stays usable in fullscreen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 430 });
  await page.goto("components/cinema-footers/");
  await page.getByRole("tab", { name: "Code" }).click();
  const source = page.getByRole("combobox", { name: "Source file" });
  const menu = page.getByRole("listbox", { name: "Source file" });
  await page.locator(".source-file").evaluate(el => Object.assign((el as HTMLElement).style, {
    position: "fixed", right: "2px", bottom: "2px", zIndex: "2"
  }));
  await source.click();
  await expectInsideViewport(menu);
  expect((await menu.boundingBox())!.y).toBeLessThan((await source.boundingBox())!.y);
  expect(await menu.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  await page.setViewportSize({ width: 300, height: 380 });
  await expectInsideViewport(menu);
  await source.press("End");
  await expect(menu.getByRole("option").last()).toBeInViewport({ ratio: 1 });
  await source.press("Escape");
  await expect(source).toBeFocused();
  await expect(source).toHaveText("silver-screen.html");
  await page.getByRole("button", {name:"Open full screen"}).click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.className)).toBe("playground");
  await source.click();
  await expectInsideViewport(menu);
  await menu.getByRole("option", { name: "marquee-reveal.html" }).click();
  await expect(page.locator(".source-view")).toContainText("Marquee reveal");
  await expect(menu).toBeHidden();
});

test("source and install menus stay within the mobile viewport and dismiss with Escape", async ({page}) => {
  await page.setViewportSize({width: 320, height: 420});
  await page.goto("components/cinema-footers/");
  await page.getByRole("tab", {name:"Code"}).click();
  const source = page.getByRole("combobox", {name:"Source file"});
  await source.press("ArrowDown");
  await expectInsideViewport(page.getByRole("listbox", {name:"Source file"}));
  await source.pressSequentially("folder-index.html");
  await source.press("Enter");
  await expect(source).toHaveText("folder-index.html");
  const install = page.getByRole("button", { name: "Installation options" });
  await install.click();
  await expectInsideViewport(page.locator(".install-menu"));
  await install.press("Escape");
  await expect(page.locator(".install-menu")).toBeHidden();
});
