import { expect, test } from "@playwright/test";
import { unzipSync } from "fflate";

test("the split-flap board download runs offline and displays a custom message", async ({ page, request }) => {
  const response = await request.get("downloads/split-flap-board.zip");
  expect(response.ok()).toBe(true);
  const archive = unzipSync(await response.body());
  expect(Object.keys(archive)).toEqual(expect.arrayContaining(["index.html", "script.js", "style.css", "README.md"]));
  await page.route("**/*", async route => {
    const path = new URL(route.request().url()).pathname.slice(1);
    const bytes = archive[path];
    if (!bytes) return route.abort();
    const types: Record<string, string> = { html: "text/html", js: "text/javascript", css: "text/css", woff2: "font/woff2" };
    const extension = path.split(".").pop()!;
    return route.fulfill({ body: Buffer.from(bytes), contentType: types[extension] ?? "application/octet-stream" });
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("http://offline.test/index.html");
  const message = page.getByRole("textbox");
  await message.fill("NEXT TRAIN\nPLATFORM 04");
  await page.getByRole("button", { name: "Display message" }).click();
  await expect(page.locator("split-flap-board")).toHaveAccessibleName(/NEXT TRAIN.*PLATFORM 04/s);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("a new message interrupts moving flaps and settles on the latest letters", async ({ page }) => {
  await page.goto("lab/split-flap-board/index.html");
  const board = page.locator("split-flap-board");
  await expect(board.locator(".sf-row")).toHaveCount(6);
  await expect(board.locator(".sf-cell")).toHaveCount(132);
  await board.evaluate(el => el.setAttribute("message", "FIRST TRANSMISSION"));
  await expect(board.locator(".sf-turning").first()).toBeVisible();
  await board.evaluate(el => el.setAttribute("message", "SECOND MESSAGE"));
  await expect(board).toHaveAttribute("aria-busy", "false");
  const visible = await board.locator(".sf-top:not(.sf-turn-top)").evaluateAll(leaves =>
    leaves.map(leaf => leaf.getAttribute("data-glyph")).join("").trim(),
  );
  expect(visible).toBe("SECOND MESSAGE");
});
