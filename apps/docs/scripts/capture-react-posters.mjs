// Run against a local site build to refresh the React components' WebP share images.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { firefox } from "playwright";
import { reactCatalog } from "../src/examples/react-catalog.ts";

const site = process.argv[2];
if (!site) throw new Error("Pass the local site URL, including its base path.");
const base = new URL(site.replace(/\/?$/, "/"));
const browser = await firefox.launch();
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, colorScheme: "light" });
  for (const { slug } of reactCatalog) {
    await page.goto(new URL("components/" + slug + "/", base).href);
    const stage = page.locator("astro-island:not([ssr]) .detail-stage");
    await stage.evaluate(el => {
      el.setAttribute("popover", "manual");
      el.showPopover();
      Object.assign(el.style, { position: "fixed", inset: "0", margin: "0", width: "100vw", height: "100vh", maxHeight: "none", border: "0", borderRadius: "0" });
    });
    await page.evaluate(() => document.fonts.ready);
    const target = fileURLToPath(new URL("../public/previews/" + slug + ".webp", import.meta.url));
    execFileSync("cwebp", ["-quiet", "-q", "88", "-o", target, "--", "-"], { input: await stage.screenshot() });
  }
} finally {
  await browser.close();
}
