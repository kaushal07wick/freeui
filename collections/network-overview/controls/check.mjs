import assert from "node:assert/strict";
import { firefox } from "playwright";

const url = process.argv[2] || "http://127.0.0.1:5194/controls/";
const browser = await firefox.launch();
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const colorScheme of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme });
    await page.goto(url);
    const badges = page.locator("[data-connection]");
    const compact = page.getByRole("button", { name: "Compact badges" });
    await compact.waitFor();
    assert.deepEqual(await badges.allTextContents(), ["Online", "Live", "Offline", "Interrupted", "Connecting", "Unverified"]);
    const shadow = () => compact.evaluate(el => getComputedStyle(el).boxShadow);
    await page.mouse.move(0, 0);
    assert.equal(await shadow(), "none");
    await compact.hover();
    assert.match(await shadow(), /inset/);
    await compact.press("Space");
    await compact.blur();
    await page.mouse.move(0, 0);
    assert.match(await shadow(), /inset/);
    assert.equal(await page.locator("[data-compact]").count(), 6);
    assert.equal(await badges.first().getAttribute("title"), "Online");
    await compact.press("Enter");
    assert.equal(await compact.getAttribute("aria-pressed"), "false");
    assert(await page.getByRole("button", { name: "Disabled" }).isDisabled());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  assert.deepEqual(errors, []);
  console.log("Both controls passed in Firefox, in light and dark mode.");
} finally {
  await browser.close();
}
