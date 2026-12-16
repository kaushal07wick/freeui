import { expect, test } from "@playwright/test";

test("IRIS Buddy accepts a question, restores focus, and remembers its skin", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("components/iris-buddy/");
  const frame = page.frameLocator('iframe[title="IRIS Buddy"]');
  const skin = frame.getByRole("combobox", { name: "Skin" });
  await skin.click();
  await expect(frame.getByRole("listbox", { name: "Skin" })).toBeVisible();
  await skin.press("End");
  await skin.press("Enter");
  await expect(skin).toHaveText("Old school");
  await expect(frame.locator(".hat").first()).toBeVisible();

  const buddy = frame.getByRole("button", { name: "Open IRIS Buddy chat" });
  await buddy.press("Enter");
  const dialog = frame.getByRole("dialog");
  const query = dialog.getByRole("textbox", { name: "Message to Buddy" });
  await expect(query).toBeFocused();
  await query.fill("Camera health");
  await query.press("Enter");
  await expect(dialog.getByRole("log")).toContainText("8 of 9 cameras");
  await query.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(buddy).toBeFocused();
  await page.reload();
  await expect(skin).toHaveText("Old school");
});

test("Buddy fits a phone and supports themed skins, dragging and release", async ({ page }) => {
  await page.setViewportSize({ width: 340, height: 530 });
  await page.goto("lab/iris-buddy/index.html");
  const skin = page.getByRole("combobox", { name: "Skin" });
  const root = page.locator("html");
  for (const [label, key] of [["Light", "light"], ["Cyberpunk", "cyberpunk"], ["Dark", "dark"]]) {
    await skin.click();
    await page.getByRole("option", { name: label, exact: true }).click();
    await expect(root).toHaveAttribute("data-skin", key);
    await expect(skin).toHaveText(label);
  }
  const buddy = page.getByRole("button", { name: "Open IRIS Buddy chat" });
  const box = await buddy.boundingBox();
  if (!box) throw new Error("The mascot must be visible");
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 42, y + 14, { steps: 4 });
  await page.mouse.up();
  await expect(buddy).toHaveClass(/pinned/);
  await expect(page.getByRole("dialog")).toBeHidden();
  const motion = page.locator("#motion");
  await motion.focus();
  await motion.press("Enter");
  await expect(motion).toHaveAttribute("aria-pressed", "true");
  await motion.press("Enter");
  await expect(motion).toHaveAttribute("aria-pressed", "false");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  expect(overflow).toBe(false);
});
