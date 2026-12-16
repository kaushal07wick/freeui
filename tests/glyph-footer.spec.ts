import { expect, test } from "@playwright/test";

test("footer links resolve on hover and focus with stable accessible names", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("lab/glyph-scramble-footer/");
  const links = page.getByRole("navigation", {name: "Footer"}).getByRole("link");
  await expect(links).toHaveCount(17);
  const first = links.first();
  const text = first.locator("span");
  const name = await text.innerText();
  await first.hover();
  await expect(text).not.toHaveText(name);
  await expect(first).toHaveAccessibleName(name);
  await expect.poll(() => first.evaluate(el => getComputedStyle(el, "::before").width)).toBe("8px");
  await expect(text).toHaveText(name);
  await page.keyboard.press("Tab");
  await links.nth(1).focus();
  await expect(links.nth(1).locator("span")).not.toHaveText("Iron Man");
  await expect(links.nth(1)).toHaveAccessibleName("Iron Man");
  await expect(links.nth(1).locator("span")).toHaveText("Iron Man");
  await page.emulateMedia({reducedMotion:"reduce"});
  await first.focus();
  await expect(text).toHaveText(name);
  await page.setViewportSize({width:360,height:760});
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  const canvas = page.locator("canvas");
  await expect.poll(() => canvas.evaluate(el => {
    const ctx = el.getContext("2d")!;
    const {data} = ctx.getImageData(0, 0, el.width, el.height);
    for (let i=0; i<data.length; i+=4) if (data[i]>100 && data[i+3]>40) return true;
    return false;
  })).toBe(true);
  expect(errors).toEqual([]);
});
