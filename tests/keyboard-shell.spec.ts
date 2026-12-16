import { expect, test, type Locator, type Page } from "@playwright/test";

function tab(page: Page) {
  // macOS WebKit uses Option+Tab to include links and buttons with default browser settings.
  const macWebKit = process.platform === "darwin" && page.context().browser()?.browserType().name() === "webkit";
  return page.keyboard.press(macWebKit ? "Alt+Tab" : "Tab");
}

async function tabTo(page: Page, target: Locator, limit = 12) {
  for (let step = 0; step < limit; step++) {
    await tab(page);
    if (await target.evaluate(element => element.matches(":focus"))) return;
  }
  await expect(target).toBeFocused({ timeout: 500 });
}

test("keyboard visitors can pass the shutter, search, and use the entire source toolbar", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {
    value: { writeText: (text: string) => { document.documentElement.dataset.copied = text; } },
  }));
  await page.goto("./");
  const entrance = page.getByRole("dialog");
  await expect(entrance.getByRole("heading", { level: 1 })).toBeFocused();
  await tabTo(page, entrance.getByRole("button", { name: "Show components" }));
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Component library" })).toBeFocused();
  await page.keyboard.press("/");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.type("paper textures");
  await tabTo(page, page.getByRole("link", { name: "Paper textures", exact: true }).first());
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Paper textures" })).toBeFocused();
  await expect(page.getByRole("tab", { name: "Preview" })).toBeVisible();
  await tab(page);
  await expect(page.getByRole("tab", { name: "Preview" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Code", exact: true })).toBeFocused();

  await tabTo(page, page.getByRole("button", { name: "Installation options" }));
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Copy npx command" })).toBeVisible();
  await tabTo(page, page.getByRole("button", { name: "Copy npx command" }));
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-copied", /add paper-textures$/);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Installation options" })).toBeFocused();
  await tabTo(page, page.getByRole("button", { name: "Copy prompt" }));
  await page.keyboard.press("Space");
  await expect(page.locator("html")).toHaveAttribute("data-copied", /Integrate the FreeUI/);
  await tabTo(page, page.getByRole("button", { name: "Open full screen" }));
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Exit full screen" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Open full screen" })).toBeFocused();

  const picker = page.getByRole("combobox", { name: "Source file" });
  await tabTo(page, picker);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.type("film.html");
  await page.keyboard.press("Enter");
  await expect(picker).toHaveText("film.html");
  await tabTo(page, page.getByRole("button", { name: "Copy component" }));
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-copied", /<!doctype html/i);
});

for (const width of [1280, 390]) {
  test(`skip navigation reaches component content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 780 });
    await page.goto("components/paper-textures/");
    await tab(page);
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
    await expect(page.getByRole("tab", { name: "Preview" })).toBeVisible();
    await tab(page);
    await expect(page.getByRole("tab", { name: "Preview" })).toBeFocused();
  });
}

test("a compact sidebar hands focus to search and closes when tabbing into content", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto("components/");
  const toggle = page.locator("#sidebar-toggle");
  await tabTo(page, toggle);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Space");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await tabTo(page, page.locator("#index-Footers"));
  await page.keyboard.press("Enter");
  await expect(page.locator("#index-back")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#index-Footers")).toBeFocused();
  await tabTo(page, page.getByRole("navigation", { name: "Component navigation" }).getByRole("link", { name: "Docs", exact: true }));
  await tab(page);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".pick-sand")).toBeFocused();
  await page.keyboard.press("/");
  await tabTo(page, page.getByRole("link", { name: "CLI & MCP", exact: true }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/guides\/cli-mcp\/$/);
  await expect(page.getByRole("tab", { name: "Claude" })).toBeVisible();
  await tabTo(page, page.getByRole("tab", { name: "Claude" }));
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "MCP", exact: true })).toBeFocused();
});

test("agent instructions remain readable while their keyboard controls hydrate", async ({ page }) => {
  let release!: () => void;
  const ready = new Promise<void>(resolve => { release = resolve; });
  await page.route(url => url.pathname.includes("AgentSetup"), async route => {
    await ready;
    await route.continue();
  });
  try {
    await page.goto("guides/cli-mcp/", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: "CLI & MCP" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Connect Claude Code" })).toBeVisible();
    await expect(page.locator(".agent-tabs")).toBeHidden();
  } finally {
    release();
  }
  await expect(page.getByRole("tab", { name: "Claude" })).toBeVisible();
});
