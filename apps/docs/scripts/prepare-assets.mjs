import "./prepare-footers.mjs";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { prepareGhostboardMarks } from "../../../collections/ghostboard-marks/prepare.mjs";
import { nativeCatalog } from "../src/examples/native-catalog.ts";
import { rolldown } from "rolldown";

const assets = new URL("../public/lab/cursor-robot/assets/", import.meta.url);
await mkdir(assets, { recursive: true });
const bundle = await rolldown({ input: fileURLToPath(import.meta.resolve("@splinetool/runtime")), platform: "browser" });
try {
  // Copy component embeds this module as a data URL, so its imports must travel with it.
  await bundle.write({ file: fileURLToPath(new URL("spline.mjs", assets)), format: "esm", codeSplitting: false, minify: true });
} finally {
  await bundle.close();
}
await copyFile(new URL("process.wasm", import.meta.resolve("@splinetool/modelling-wasm")), new URL("process.wasm", assets));

const lab = new URL("../public/lab/", import.meta.url);
const menuBar = new URL("menu-bar/", lab);
await mkdir(menuBar, { recursive: true });
await copyFile(new URL("../../../design-lab/menu-bar-preview/index.html", import.meta.url), new URL("index.html", menuBar));
await prepareGhostboardMarks(lab);
await copyFile(new URL("search-modal/script.js", lab), new URL("bi-search-modal-with-detail/script.js", lab));
for (const {slug} of nativeCatalog) {
  const index = new URL(slug + "/index.html", lab);
  if ((await readFile(index, "utf8")).includes('src="freeui-picker.js"')) {
    await copyFile(new URL("../freeui-picker.js", lab), new URL("freeui-picker.js", index));
  }
}
