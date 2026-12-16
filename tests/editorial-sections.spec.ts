import { expect, test } from "@playwright/test";
import { unzipSync } from "fflate";

const slugs = ["screening-marquee", "glass-feature-grid", "editorial-directory-footer", "glass-ticket-cta", "fluted-glass-rectangle"];

test("each extraction has its own preview, source archive and thumbnail", async ({request}) => {
  for (const slug of slugs) {
    const page = await request.get("components/" + slug + "/");
    expect(page.ok(), slug).toBe(true);
    expect(await page.text()).toContain("/lab/" + slug + "/index.html");
    const zip = await request.get("downloads/" + slug + ".zip");
    expect(zip.ok(), slug).toBe(true);
    const files = unzipSync(new Uint8Array(await zip.body()));
    expect(Object.keys(files)).toEqual(expect.arrayContaining(["index.html", "style.css", "FreeUI-LICENSE.txt"]));
    const html = new TextDecoder().decode(files["index.html"]);
    expect(await (await request.get("lab/" + slug + "/index.html")).text()).toBe(html);
    expect((await request.get("previews/" + slug + ".webp")).headers()["content-type"]).toContain("image/webp");
    if (slug === "fluted-glass-rectangle") {
      expect(Object.keys(files)).toEqual(expect.arrayContaining(["script.js", "assets/slab.webp", "assets/three-r160.js", "assets/three-LICENSE.txt"]));
    }
  }
});

test("the screening marquee pauses and resumes with the keyboard", async ({page}) => {
  await page.goto("lab/screening-marquee/index.html");
  const pause = page.getByRole("checkbox", {name: "Pause scrolling"});
  await pause.press("Space");
  await expect(pause).toBeChecked();
  await expect(page.locator(".track")).toHaveCSS("animation-play-state", "paused");
  await pause.press("Space");
  await expect(pause).not.toBeChecked();
  await expect(page.locator(".track")).toHaveCSS("animation-play-state", "running");
});

test("the glass ticket opens and closes from the keyboard", async ({page}) => {
  await page.goto("lab/glass-ticket-cta/index.html");
  await page.getByRole("button", {name: "View screening pass"}).press("Enter");
  await expect(page.locator("#pass")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#pass")).toBeHidden();
});
