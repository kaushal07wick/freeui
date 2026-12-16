import { expect, test } from "@playwright/test";

test("the agent guide exposes local setup and copies the selected client command", async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {value: {
    writeText(value: string) { document.documentElement.dataset.clipboard = value; },
  }}));
  await page.goto("components/");
  const guides = page.getByRole("navigation", {name: "Component navigation"}).getByRole("list", {name: "Guides"});
  await expect(guides.getByRole("link")).toHaveText(["CLI & MCP", "Docs"]);
  await expect(guides.getByRole("link", {name: "Docs", exact:true})).toHaveAttribute("href", /\/guides\/installation\/$/);
  await guides.getByRole("link", {name: "CLI & MCP", exact: true}).click();
  await expect(page.getByRole("heading", {name: "Use FreeUI in your agent"})).toBeVisible();
  await page.getByRole("tab", {name:"Codex", exact:true}).click();
  await page.getByRole("button", {name:"Copy connect codex"}).click();
  await expect(page.locator("html")).toHaveAttribute("data-clipboard", /codex mcp add freeui -- node/);
  await page.getByRole("tab", {name:"Codex", exact:true}).press("ArrowRight");
  await expect(page.getByRole("tab", {name:"Cursor", exact:true})).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("127.0.0.1:4340/mcp");
  await page.setViewportSize({width:320,height:640});
  await page.getByRole("tab", {name:"npm", exact:true}).click();
  await expect(page.getByRole("tabpanel")).toContainText("kaushal1234-freeui-mcp-0.1.0.tgz");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.getByRole("tab", {name:"Lovable", exact:true}).click();
  await expect(page.getByRole("tabpanel")).toContainText("publicly reachable server URL");
});

test("Docs opens from the mobile library menu", async ({page}) => {
  await page.setViewportSize({width:390,height:780});
  await page.goto("components/");
  await page.getByRole("button", {name:"Open sidebar"}).click();
  const rail = page.getByRole("navigation", {name:"Component navigation"});
  await rail.getByRole("link", {name:"Docs", exact:true}).click();
  await expect(page).toHaveURL(/\/guides\/installation\/$/);
  await expect(page.locator("#install")).toBeVisible();
});
