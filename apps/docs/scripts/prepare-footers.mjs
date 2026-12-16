import { copyFile, mkdir, readFile, readdir, unlink } from "node:fs/promises";
import { cinemaFooters } from "../src/examples/cinema-footers.ts";

const lab = new URL("../public/lab/", import.meta.url);
const original = new URL("cinema-footers/", lab);

// Each standalone bundle carries only the files referenced by this edition.
for (const {slug} of cinemaFooters) {
  const folder = new URL(slug + "/", lab);
  const html = await readFile(new URL(slug + ".html", original), "utf8");
  const files = [...html.matchAll(/<(?:script|link)\b[^>]*? (?:src|href)="([\w-]+\.(?:js|css))"/g)].map(match => match[1]);
  const sources = await Promise.all(files.map(file => readFile(new URL(file, original), "utf8")));
  const assets = new Set([html, ...sources].flatMap(source => [...source.matchAll(/assets\/[\w.-]+/g)].map(match => match[0])));
  if (assets.has("assets/jetbrains-mono-latin.woff2")) assets.add("assets/jetbrains-mono-OFL.txt");
  await mkdir(new URL("assets/", folder), {recursive: true});
  await copyFile(new URL(slug + ".html", original), new URL("index.html", folder));
  const dependencies = new Set([...files, ...assets, "Portfolio-LICENSE.txt"]);
  for (const file of dependencies) {
    await copyFile(new URL(file, original), new URL(file, folder));
  }
  for (const file of await readdir(folder, {recursive: true})) {
    if (file !== "assets" && file !== "index.html" && !dependencies.has(file)) {
      await unlink(new URL(file, folder)).catch(error => { if (error.code !== "ENOENT") throw error; });
    }
  }
}
