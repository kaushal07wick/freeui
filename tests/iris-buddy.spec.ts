import { expect, test } from "@playwright/test";

test("IRIS Buddy accepts a question, restores focus, and remembers its skin", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("components/iris-buddy/");
  const frame = page.frameLocator('iframe[title="IRIS Buddy"]');
  const skin = frame.getByRole("combobox", { name: "Skin" });
  await skin.selectOption("oldschool");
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
  await expect(skin).toHaveValue("oldschool");
});
