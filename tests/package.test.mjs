import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as components from "@kaushal1234/freeui";

test("each component ships types, an export, standalone source and its stylesheet", async () => {
  const directory = new URL("../packages/react/src/components/", import.meta.url);
  const sourceFiles = await readdir(directory);
  const styles = await readFile(new URL(import.meta.resolve("@kaushal1234/freeui/styles.css")), "utf8");
  const names = sourceFiles.filter(name => name.endsWith(".tsx")).map(name => name.slice(0, -4)).sort();
  assert.deepEqual(names, ["AssistantOrb", "Folders", "KoiPond", "SandFooter", "ShopShutter"]);
  assert.deepEqual(Object.keys(components).sort(), names);
  for (const name of names) {
    assert.ok(sourceFiles.includes(name + ".css"));
    assert.ok(styles.includes(`"./components/${name}.css"`));
    const declaration = await readFile(new URL(`../packages/react/dist/components/${name}.d.ts`, import.meta.url), "utf8");
    assert.ok(declaration.includes(name + "Props"));
  }
});

test("new React exports render useful markup without a browser", () => {
  const render = (component, props) => renderToStaticMarkup(createElement(component, props));
  const koi = render(components.KoiPond, { look: "ink", interactive: false });
  assert.match(koi, /data-look="ink"/);
  assert.match(koi, /aria-hidden="true"/);
  for (const variant of ["glass", "material-texture", "tech-mono-folder", "tech-mono-straight"]) {
    const folder = render(components.Folders, { variant, label: "Production", files: ["outtake.wav"] });
    assert.match(folder, /aria-label="Production"/);
    if (variant === "glass") assert.match(folder, /aria-pressed="false"/);
    else assert.match(folder, /outtake.wav/);
  }
  const sand = render(components.SandFooter, { theme: "dark", children: createElement("a", { href: "/cast" }, "Cast") });
  assert.match(sand, /data-theme="dark"/);
  assert.match(sand, /href="\/cast"/);
});
