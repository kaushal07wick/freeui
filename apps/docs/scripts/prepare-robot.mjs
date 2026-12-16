import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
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
