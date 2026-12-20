// Package the same renderers and artwork used by the interactive catalog.
import { copyFile, cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const lab = new URL("../../apps/docs/public/lab/", import.meta.url);
const runtime = new URL("./dist/runtime/", import.meta.url);
const source = file => readFile(new URL(file, lab), "utf8");
const emit = (file, text) => writeFile(new URL(file, runtime), text);
const copy = (from, to) => copyFile(new URL(from, lab), new URL(to, runtime));
await mkdir(new URL("assets/", runtime), { recursive: true });

const koi = await source("koi-pond/assets/koi-engine.js");
const pond = await source("koi-pond/pond.js");
await emit("koi.js", koi + "\n" + pond + "\nexport function mountKoiPond(canvas, options) { return createKoiPond(canvas, { ...options, engine: KoiEngine }); }\n");
await emit("sand.js", await source("cinema-footers/sand-footer.js") + "\nexport { mountSandFooter };\n");
await emit("glass.js", await source("folders/script.js") + "\nexport { mountGlassFolder };\n");

for (const [component, files] of Object.entries({
  folders: ["jura-bold.woff2", "hack-regular.ttf", "hack-bold.ttf", "reel.svg", "score.svg"],
  "cinema-footers": ["terrain-day.webp", "terrain-night.webp", "terrain-day-small.webp", "terrain-night-small.webp"],
  "koi-pond": ["pond-natural.webp", "pond-ink.webp", "pond-violet.webp"],
})) {
  for (const file of files) await copy(component + "/assets/" + file, "assets/" + file);
}

for (const file of ["folders/assets/FONT-LICENSES.txt", "koi-pond/KOIPOND-LICENSE.txt", "koi-pond/THREE-LICENSE.txt", "cinema-footers/Portfolio-LICENSE.txt"]) {
  await copy(file, file.split("/").pop());
}
const folders = await source("folders/style.css");
const fonts = [...folders.matchAll(/@font-face\s*\{[^}]+\}/g)].map(match => match[0]).join("\n");
const folderStyles = folders.replace(/@font-face\s*\{[^}]+\}/g, "");
await emit("folders.css", (fonts + "\n@scope (.freeui-folders) {\n" + folderStyles + "\n}").replaceAll('"Jura"', '"FreeUI Jura"').replaceAll('"Hack Nerd Font Mono"', '"FreeUI Hack Mono"'));
const sand = await source("cinema-footers/sand-footer.css");
await emit("sand.css", "@scope (.freeui-sand-footer) {\n" + sand.replaceAll(".site-footer", ":scope") + "\n}");


// Keep the supplied interactive modules alongside their typed React entry points.
const components = new URL("./src/components/", import.meta.url);
const compiled = new URL("./dist/components/", import.meta.url);
await mkdir(compiled, { recursive: true });
for (const name of await readdir(components)) {
  if (name.endsWith(".assets")) await cp(new URL(name, components), new URL(name, compiled), { recursive: true });
  if (name.endsWith(".original.js") || name.endsWith(".media.js")) await copyFile(new URL(name, components), new URL(name, compiled));
}
