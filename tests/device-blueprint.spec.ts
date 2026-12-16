import { expect, test } from "@playwright/test";
import { unzipSync, strFromU8 } from "fflate";

test("the blueprint assembles, exposes part labels, and ships offline", async ({page,request}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("lab/device-blueprint/index.html");
  const toggle=page.getByRole("checkbox", {name:"Exploded view"});
  const motor=page.getByRole("group",{name:"Capstan motor",exact:true});
  await expect(toggle).toBeChecked();
  await expect(motor).toBeVisible();
  await motor.focus();
  await expect(motor.locator("text")).toHaveCSS("text-decoration-line","underline");
  const base=page.locator(".part.base");
  const open=await base.evaluate(el=>getComputedStyle(el).transform);
  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(toggle).not.toBeChecked();
  await expect(motor).toBeHidden();
  await expect.poll(()=>base.evaluate(el=>getComputedStyle(el).transform)).not.toBe(open);
  await toggle.check();
  await expect(motor).toBeVisible();
  await page.setViewportSize({width:320,height:600});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  const zip=unzipSync(await (await request.get("downloads/device-blueprint.zip")).body());
  expect(strFromU8(zip["index.html"])).toContain("Portable cassette player");
  expect(strFromU8(zip["style.css"])).toContain("prefers-reduced-motion");
  expect(Object.keys(zip).some(name => /\.(?:js|png|webp)$/.test(name))).toBe(false);
});
