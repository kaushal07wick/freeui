import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { zipSync } from "fflate";
import type { NativeEntry } from "./native-catalog";
import { highlight, type FileSet } from "./source";

const lab = fileURLToPath(new URL("public/lab/", import.meta.resolve("@freeui/docs/package.json")));

export function nativeSourceNames(item: NativeEntry) {
  return [...Object.values(item.variants), "style.css", ...(item.scripted ? ["script.js"] : []), ...(existsSync(join(lab, item.slug, "freeui-picker.js")) ? ["freeui-picker.js"] : [])];
}

export async function nativeSourceFile(item: NativeEntry, name: string) {
  const language = name.endsWith(".html") ? "html" : name.endsWith(".css") ? "css" : "js";
  return highlight(name, await readFile(join(lab, item.slug, name), "utf8"), language);
}

export async function nativeFiles(item: NativeEntry) {
  const shared: FileSet = {};
  for (const name of nativeSourceNames(item)) {
    const key = name === "index.html" ? "html" : name === "style.css" ? "css" : name === "script.js" ? "js" : name;
    shared[key] = "variantPicker" in item
      ? { name, text: "", highlighted: "" }
      : await nativeSourceFile(item, name);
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
