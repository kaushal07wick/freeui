import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { zipSync } from "fflate";
import type { NativeEntry } from "./native-catalog";
import { highlight, type FileSet } from "./source";

const lab = fileURLToPath(new URL("public/lab/", import.meta.resolve("@freeui/docs/package.json")));

export async function nativeFiles(item: NativeEntry) {
  const directory = join(lab, item.slug);
  async function load(file: string, language: "html" | "css" | "js") {
    return highlight(file, await readFile(join(directory, file), "utf8"), language);
  }
  const examples: Record<string, FileSet> = {};
  for (const [choice, file] of Object.entries(item.variants)) {
    examples[choice] = { html: await load(file, "html") };
  }
  const shared: FileSet = { css: await load("style.css", "css") };
  if (item.scripted) shared.js = await load("script.js", "js");
  return { shared, examples };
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
