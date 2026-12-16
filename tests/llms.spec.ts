import { expect, test } from "@playwright/test";
import { nativeCatalog } from "../apps/docs/src/examples/native-catalog";
import { reactCatalog } from "../apps/docs/src/examples/react-catalog";

test("the agent index lists every installable component at its public URL", async ({request, baseURL}) => {
  const response = await request.get("llms.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("text/plain");
  const body = await response.text();
  expect(body.startsWith("# FreeUI\n\n> ")).toBe(true);
  const root = new URL(new URL(baseURL!).pathname, process.env.SITE_URL || "https://kaushal07wick.github.io");
  const links = Array.from(body.matchAll(/^- \[[^\]]+\]\(([^)]+)\)/gm), match => match[1]);
  const expected = [...nativeCatalog, ...reactCatalog].map(({slug}) => root + "components/" + slug + "/");
  expect(links.filter(href => href.startsWith(root + "components/") && href !== root + "components/").sort()).toEqual(expected.sort());
  expect(links).toContain(root + "guides/cli-mcp/");
});
