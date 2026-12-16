import { expect, test } from "@playwright/test";

test("Orion previews every expression and holds the thinking state while busy", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 360, height: 650 });
  await page.goto("components/assistant-orb/");
  const choices = page.getByRole("group", { name: "Example" });
  const orb = page.getByRole("button", { name: "Play with Orion" });
  for (const name of ["Happy", "Giggling", "Laughing", "Sad", "Crying", "Thinking"]) {
    await choices.getByRole("button", { name, exact: true }).click();
    await expect(orb).toHaveAttribute("data-expression", name.toLowerCase());
    if (name === "Crying") await expect(orb.locator(".fu-orb-tear")).toHaveCount(2);
  }
  expect((await orb.boundingBox())!.width).toBeGreaterThanOrEqual(44);
  await expect(orb).toBeDisabled();
  await orb.focus();
  await page.keyboard.press("Enter");
  await expect(orb).toHaveAttribute("data-expression", "thinking");
  await expect(orb.locator(".fu-orb-eye").first()).toHaveCSS("animation-name", "none");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Orion tracks the pointer, greets, and cycles the original reactions from the keyboard", async ({ page }) => {
  await page.goto("components/assistant-orb/");
  const orb = page.getByRole("button", { name: "Play with Orion" });
  await orb.hover({ force: true });
  await expect(orb).toHaveAttribute("data-expression", "giggling");
  await expect(orb).toHaveAttribute("data-expression", "laughing");
  await page.mouse.move(10, 10);
  await expect(orb).toHaveAttribute("data-expression", "happy");
  await expect.poll(() => orb.evaluate(el => parseFloat((el as HTMLElement).style.getPropertyValue("--fu-gaze-x")))).toBeLessThan(0);
  for (const emotion of ["giggling", "laughing", "happy", "sad", "crying", "thinking"]) {
    await orb.press("Space");
    await expect(orb).toHaveAttribute("data-expression", emotion);
  }
  await expect(orb).toHaveAttribute("data-expression", "happy", { timeout: 4000 });
});

test("the copied component includes the selected emotion, animation CSS and original notice", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: (text: string) => { Object.assign(window, { copiedOrb: text }); },
    } });
  });
  await page.goto("components/assistant-orb/");
  await page.getByRole("group", { name: "Example" }).getByRole("button", { name: "Sad" }).click();
  await page.getByRole("tab", { name: "Code" }).click();
  await page.getByRole("button", { name: "Copy component" }).click();
  const read = () => page.evaluate(() => (window as Window & { copiedOrb?: string }).copiedOrb);
  await expect.poll(read).toContain('<AssistantOrb emotion="sad"');
  const copy = await read();
  expect(copy).toContain("@keyframes fu-orb-float");
  expect(copy).toContain("Copyright (c) 2026 Lorenzo Cabra");
  expect(copy).not.toContain('from "@kaushal1234/freeui"');
});
