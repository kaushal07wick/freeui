import { expect, test } from "@playwright/test";

test("crawlers can read the canonical pages, share artwork and site map without JavaScript", async ({ browser, baseURL, request }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("./");
    const canonical = page.locator('link[rel="canonical"]');
    const home = new URL((await canonical.getAttribute("href"))!);
    expect(home.protocol).toBe("https:");
    const card = page.locator('meta[property="og:image"]');
    const image = new URL((await card.getAttribute("content"))!);
    expect(image.href).toBe(new URL("freeui-social.jpg", home).href);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", image.href);
    expect((await request.get(new URL(image.pathname, baseURL).href)).headers()["content-type"]).toContain("image/jpeg");

    const sitemap = new URL("sitemap.xml", home).href;
    expect(await (await request.get(new URL("robots.txt", baseURL).href)).text()).toContain("Sitemap: " + sitemap);
    const xml = await (await request.get(new URL("sitemap.xml", baseURL).href)).text();
    const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain(home.href);
    expect(urls).not.toContain(new URL("oracle/", home).href);
    await page.goto("oracle/");
    await expect(canonical).toHaveAttribute("href", home.href);

    await page.goto("components/vinyl-player/");
    expect(urls).toContain((await canonical.getAttribute("href"))!);
    const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)["@graph"];
    expect(graph.find((node: { mainEntity?: unknown }) => node.mainEntity).mainEntity.name).toBe("Vinyl player");
    await expect(card).toHaveAttribute("content", new URL("previews/vinyl-player.webp", home).href);
  } finally {
    await context.close();
  }
});
