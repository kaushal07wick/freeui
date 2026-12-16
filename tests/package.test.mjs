import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as components from "@kaushal07wick/freeui";

test("each component ships types, an export, standalone source and its stylesheet", async () => {
  const directory = new URL("../packages/react/src/components/", import.meta.url);
  const sourceFiles = await readdir(directory);
  const styles = await readFile(new URL(import.meta.resolve("@kaushal07wick/freeui/styles.css")), "utf8");
  const names = sourceFiles.filter(name => name.endsWith(".tsx")).map(name => name.slice(0, -4)).sort();
  assert.deepEqual(names, ["LevelMeter", "RockerSwitch", "ShopShutter"]);
  assert.deepEqual(Object.keys(components).sort(), names);
  for (const name of names) {
    assert.ok(sourceFiles.includes(name + ".css"));
    assert.ok(styles.includes(`"./components/${name}.css"`));
    const declaration = await readFile(new URL(`../packages/react/dist/components/${name}.d.ts`, import.meta.url), "utf8");
    assert.ok(declaration.includes(name + "Props"));
  }
});

test("the meter exposes a finite percentage and lights the matching segments", () => {
  for (const [value, percent, lit] of [[-2, 0, 0], [75, 75, 15], [105, 100, 20], [NaN, 0, 0]]) {
    const html = renderToStaticMarkup(createElement(components.LevelMeter, { label: "Output", value }));
    assert.ok(html.includes(`aria-valuenow="${percent}"`));
    assert.equal((html.match(/data-lit="true"/g) || []).length, lit);
  }
});
