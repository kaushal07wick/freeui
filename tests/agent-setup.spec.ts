import { expect, test } from "@playwright/test";

test("the agent guide shows registry setup and copies the selected client command", async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {value: {
    writeText(value: string) { document.documentElement.dataset.clipboard = value; },
  }}));
  await page.goto("components/");
  const guides = page.getByRole("navigation", {name: "Component navigation"}).getByRole("list", {name: "Guides"});
  await expect(guides.getByRole("link")).toHaveText(["CLI & MCP", "Docs"]);
  await expect(guides.getByRole("link", {name: "Docs", exact:true})).toHaveAttribute("href", /\/guides\/installation\/$/);
  await guides.getByRole("link", {name: "CLI & MCP", exact: true}).click();
  const title = page.getByRole("heading", {name: "CLI & MCP", level:1});
  await expect(title).toBeVisible();
  await expect(title).toHaveCSS("font-family", /DM Sans/);
  await expect(page.getByRole("tab")).toHaveText(["Claude", "Codex", "Gemini", "npm", "MCP"]);
  const guide = page.locator(".agent-guide");
  const mark = guide.getByRole("img", {name:"FreeUI", exact:true});
  await expect(mark).toHaveAttribute("src", /\/mark\.svg.*#brand$/);
  await expect(mark).toHaveJSProperty("naturalWidth", 64);
  for (const name of ["Claude", "Codex", "Gemini", "npm", "MCP"]) {
    await page.getByRole("tab", {name, exact:true}).click();
    const logo = guide.getByRole("img", {name:name + " logo", exact:true});
    await expect(logo).toHaveAttribute("src", new RegExp("/brands/" + name.toLowerCase() + "\\.svg$"));
    await expect.poll(() => logo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(page.getByRole("tabpanel", {name, exact:true})).toBeVisible();
  }
  await page.getByRole("tab", {name:"Codex", exact:true}).click();
  await page.getByRole("button", {name:"Copy connect codex"}).click();
  await expect(page.locator("html")).toHaveAttribute("data-clipboard", "codex mcp add freeui -- freeui-mcp");
  await page.getByRole("tab", {name:"Codex", exact:true}).press("ArrowRight");
  await expect(page.getByRole("tab", {name:"Gemini", exact:true})).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("gemini mcp add --scope user --transport stdio freeui freeui-mcp");
  await expect(page.getByRole("button", {name:"Copy connect gemini"})).toBeVisible();
  await page.setViewportSize({width:320,height:640});
  await page.getByRole("tab", {name:"npm", exact:true}).click();
  await expect(page.getByRole("tabpanel")).toContainText("npx addfmb freeui-cli add koi-pond");
  await expect(page.getByRole("tabpanel")).toContainText("npm install @kaushal1234/freeui");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.getByRole("tab", {name:"npm", exact:true}).press("End");
  await expect(page.getByRole("tab", {name:"MCP", exact:true})).toBeFocused();
  await page.getByRole("button", {name:"Copy stdio configuration"}).click();
  const config = JSON.parse(await page.locator("html").getAttribute("data-clipboard") ?? "{}");
  expect(config.mcpServers.freeui).toEqual({command:"freeui-mcp", args:[]});
  await page.getByRole("button", {name:"Copy server command"}).click();
  await expect(page.locator("html")).toHaveAttribute("data-clipboard", "freeui-mcp --http");
  await page.getByRole("button", {name:"Copy server URL"}).click();
  await expect(page.locator("html")).toHaveAttribute("data-clipboard", "http://127.0.0.1:4340/mcp");
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`the mobile top bar follows the guide in ${colorScheme} mode`, async ({page}) => {
    await page.emulateMedia({colorScheme});
    await page.setViewportSize({width:320, height:780});
    await page.goto("components/");
    const mast = page.getByRole("navigation", {name:"Main navigation"});
    const current = mast.locator('[aria-current="page"]');
    await mast.getByRole("button", {name:"Open sidebar"}).click();
    const rail = page.getByRole("navigation", {name:"Component navigation"});
    const docs = rail.getByRole("link", {name:"Docs", exact:true});
    const cli = rail.getByRole("link", {name:"CLI & MCP", exact:true});
    const paths = (link: typeof docs) => link.locator("svg path").evaluateAll(els => els.map(el => el.getAttribute("d")));
    const book = await paths(docs);
    const terminal = await paths(cli);

    await docs.click();
    await expect(page.locator("#install")).toBeVisible();
    await expect(current).toHaveText("Docs");
    expect(await paths(current)).toEqual(book);
    await page.locator(".docs-actions").getByRole("link", {name:"CLI & MCP"}).click();
    await expect(current).toHaveText("CLI & MCP");
    expect(await paths(current)).toEqual(terminal);
    await expect(current).toBeInViewport({ratio:1});
    await page.goBack();
    await expect(current).toHaveText("Docs");
    expect(await paths(current)).toEqual(book);
    await mast.getByRole("link", {name:"Components", exact:true}).click();
    await expect(mast.getByRole("button", {name:"Open sidebar"})).toBeVisible();
    await expect(current.locator("svg")).toHaveCount(0);
  });
}
