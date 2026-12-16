import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { nativeCatalog } from "../apps/docs/src/examples/native-catalog";
import { reactCatalog } from "../apps/docs/src/examples/react-catalog";

type RegistryFile = { target: string; content: string };

test("shadcn exposes each catalog slug and self-contained native and React installs", async ({ request }) => {
  const response = await request.get("r/registry.json");
  expect(response.status()).toBe(200);
  const registry = await response.json();
  expect(registry.items.map((item: {name: string}) => item.name).sort())
    .toEqual([...nativeCatalog, ...reactCatalog].map(item => item.slug).sort());

  const pond = await (await request.get("r/koi-pond.json")).json();
  const pondFiles = new Map<string, string>(pond.files.map((file: RegistryFile) => [file.target, file.content]));
  const root = "~/public/freeui/koi-pond/";
  const poster = await readFile("apps/docs/public/lab/koi-pond/assets/pond-natural.webp");
  expect(pondFiles.get(root + "index.html")).toContain("data:image/webp;base64," + poster.toString("base64"));
  for (const name of ["pond.js", "assets/koi-engine.js", "KOIPOND-LICENSE.txt", "FreeUI-LICENSE.txt"])
    expect(pondFiles.has(root + name)).toBe(true);

  const shutter = await (await request.get("r/shop-shutter.json")).json();
  const files = new Map<string, string>(shutter.files.map((file: RegistryFile) => [file.target, file.content]));
  const dir = "@components/freeui/shop-shutter/";
  expect(files.get(dir + "index.ts")).toContain('import "./ShopShutter.css"');
  expect(files.get(dir + "ShopShutter.tsx")).toContain("export function ShopShutter");
  expect(files.get(dir + "wordmark.svg")).toContain("<svg");
});
