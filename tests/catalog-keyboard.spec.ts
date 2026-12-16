import {expect, test} from "@playwright/test";

test("Tab reveals chart data and moves between audition stages", async ({page}) => {
  await page.goto("lab/user-activity-columns/");
  await page.keyboard.press("Tab"); // Reporting period.
  await page.keyboard.press("Tab");
  await expect(page.getByRole("img", {name:"Jan · Team · 9.6k"})).toBeFocused();
  await expect(page.locator(".tipx.show")).toHaveText("Jan · Team · 9.6k");
  await page.keyboard.press("Escape");
  await expect(page.locator(".tipx")).not.toHaveClass(/show/);
  await page.keyboard.press("Tab");
  await expect(page.locator(".tipx.show")).toHaveText("Feb · Lead · 9.0k");

  await page.goto("lab/conversion-columns/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("img", {name:"First read: 3,0%"})).toBeFocused();
  await expect(page.locator(".stg .on")).toHaveText("First read");
  await page.keyboard.press("Tab");
  await expect(page.locator(".stg .on")).toHaveText("Callback");
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator(".stg .on")).toHaveText("First read");
});

test("the task chart can be replayed with Space and a collapsed prompt leaves the tab order", async ({page}) => {
  await page.goto("lab/task-progress-fill/");
  const plot = page.locator("#tp");
  await expect(plot).toHaveClass(/ready/);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", {name:"Replay"})).toBeFocused();
  await plot.evaluate(el => {
    new MutationObserver(records => {
      if (records.some(change => change.oldValue?.includes("ready") === false)) el.setAttribute("data-replayed", "true");
    }).observe(el, {attributeFilter:["class"], attributeOldValue:true});
  });
  await page.keyboard.press("Space");
  await expect(plot).toHaveAttribute("data-replayed", "true");

  await page.goto("lab/payments-funnel/");
  for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
  await expect(page.getByRole("button", {name:"Collapse prompt"})).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".iw")).toHaveJSProperty("inert", true);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("textbox")).not.toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("button", {name:"Expand prompt"})).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("textbox")).toBeFocused();
});
