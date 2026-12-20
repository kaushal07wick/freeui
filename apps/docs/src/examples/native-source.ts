import { cinemaFooters } from "./cinema-footers";
import { existsSync, readdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { bundleFiles } from "./bundle-files";
import { zipSync } from "fflate";
import type { NativeEntry } from "./native-catalog";
import { highlight, type FileSet } from "./source";

const lab = fileURLToPath(new URL("public/lab/", import.meta.resolve("@freeui/docs/package.json")));

export function nativeSourceNames(item: NativeEntry) {
  if ("singleFile" in item && item.singleFile) return Object.values(item.variants);
  if (cinemaFooters.some(footer => footer.slug === item.slug)) {
    return ["index.html", ...readdirSync(join(lab, item.slug)).filter(name => /\.(css|js)$/.test(name)).sort()];
  }
  const files: string[] = [...Object.values(item.variants), "style.css"];
  if (item.scripted) files.push("script.js");
  if (existsSync(join(lab, item.slug, "demo.js"))) files.push("demo.js");
  if (item.slug === "koi-pond") files.push("pond.js");
  if (item.category === "Marks") files.push("mark-renderer.js");
  if (item.slug === "mac-mini-hand") files.push("assets/mac-mini.svg");
  if (existsSync(join(lab, item.slug, "freeui-picker.js"))) files.push("freeui-picker.js");
  return files;
}

export async function nativeSourceFile(item: NativeEntry, name: string) {
  const language = /\.(html|svg)$/.test(name) ? "html" : name.endsWith(".css") ? "css" : "js";
  return highlight(name, await readFile(join(lab, item.slug, name), "utf8"), language);
}

export async function nativeFiles(item: NativeEntry) {
  const shared: FileSet = {};
  for (const name of nativeSourceNames(item)) {
    const key = name === "index.html" ? "html" : name === "style.css" ? "css" : name === "script.js" ? "js" : name;
    shared[key] = await nativeSourceFile(item, name);
  }
  return { shared, examples: {} };
}

export async function componentArchive(item: Parameters<typeof bundleFiles>[0]) {
  return zipSync(await bundleFiles(item));
}
