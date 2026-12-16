import { cinemaFooters } from "./cinema-footers";
import { existsSync, readdirSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { zipSync } from "fflate";
import type { NativeEntry } from "./native-catalog";
import { highlight, type FileSet } from "./source";

const lab = fileURLToPath(new URL("public/lab/", import.meta.resolve("@freeui/docs/package.json")));

export function nativeSourceNames(item: NativeEntry) {
  if (cinemaFooters.some(footer => footer.slug === item.slug)) {
    return ["index.html", ...readdirSync(join(lab, item.slug)).filter(name => /\.(css|js)$/.test(name)).sort()];
  }
  const files: string[] = [...Object.values(item.variants), "style.css"];
  if (item.scripted) files.push("script.js");
  if (item.slug === "command-search") files.push("control.css", "skynet.css");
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

export async function nativeArchive(item: NativeEntry) {
  const directory = join(lab, item.slug);
  const files: Record<string, Uint8Array> = {};
  for (const entry of await readdir(directory, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    files[relative(directory, path).split("\\").join("/")] = await readFile(path);
  }
  files["FreeUI-LICENSE.txt"] = await readFile(join(lab, "../../../../LICENSE"));
  return zipSync(files);
}
