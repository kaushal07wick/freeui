import { test, expect } from "@playwright/test";
import { unzipSync } from "fflate";

const entries = {
  "confidential-folder": "ConfidentialFolder",
  "dynamic-info": "DynamicInfo",
  "io-knob": "IOKnob",
  "social-links-button": "SocialLinksButton",
};

test("all four originals ship their source, runtime dependency, styles, notices, and preview", async ({ request }) => {
  for (const [slug, symbol] of Object.entries(entries)) {
    const registry = await (await request.get("r/" + slug + ".json")).json();
    expect(registry.dependencies).toContain("unframer@4.3.1");
    const zip = await request.get("downloads/" + slug + ".zip");
    expect(zip.ok()).toBe(true);
    const files = unzipSync(await zip.body());
    for (const name of [symbol + ".tsx", symbol + ".original.js", symbol + ".original.d.ts", symbol + ".css", symbol + ".assets/NOTICE.txt", "FreeUI-LICENSE.txt"]) {
      expect(files[name]?.length, slug + "/" + name).toBeGreaterThan(0);
      expect(registry.files.some((file: {path: string}) => file.path === slug + "/" + name)).toBe(true);
    }
    expect((await request.get("previews/" + slug + ".webp")).headers()["content-type"]).toContain("image/webp");
  }
});

test("folder, profile, switch and contact links respond in the catalog", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const go = async (slug: string) => {
    await page.goto("components/" + slug + "/");
    const stage = page.locator("astro-island:not([ssr]) .stage-" + slug);
    await expect(stage).toBeVisible();
    return stage;
  };
  const folder = (await go("confidential-folder")).getByRole("button", {name: "Confidential folder"});
  await folder.focus();
  await folder.press("Enter");
  await expect(folder).toHaveAttribute("aria-expanded", "true");
  await folder.press("Space");
  await expect(folder).toHaveAttribute("aria-expanded", "false");

  const profile = (await go("dynamic-info")).getByRole("button", {name: "Profile details"});
  await profile.click();
  await expect(profile).toHaveAttribute("aria-expanded", "true");
  await profile.press("Enter");
  await expect(profile).toHaveAttribute("aria-expanded", "false");

  const power = (await go("io-knob")).getByRole("switch", {name: "Power"});
  await power.press("Space");
  await expect(power).toBeChecked();
  await power.click();
  await expect(power).not.toBeChecked();

  const social = await go("social-links-button");
  const contact = social.getByRole("button", {name: "Get in touch"});
  await contact.focus();
  await contact.press("Enter");
  await expect(contact).toHaveAttribute("aria-expanded","true");
  await expect(social.locator('a[href="mailto:hello@example.com"]')).toBeVisible();
  await expect(social.locator('a[href="https://x.com/ofcboogeyman"]')).toBeVisible();
  expect(errors).toEqual([]);
});
