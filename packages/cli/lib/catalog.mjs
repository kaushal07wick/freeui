import { readFile, readdir } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import manifest from "../package.json" with { type: "json" };

export const sourceRoot = fileURLToPath(new URL("../dist/", import.meta.url));
export async function loadCatalog() {
  return JSON.parse(await readFile(join(sourceRoot, "catalog.json"), "utf8"));
}

export function searchCatalog(catalog, query = "") {
  const terms = query.trim().toLowerCase().split(/\s+/);
  return catalog.filter(({slug, name, category, keywords = [], description}) => {
    const text = [slug, name, category, description, ...keywords].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
}

export function findComponent(catalog, slug) {
  const item = catalog.find(entry => entry.slug === slug);
  if (!item) throw new Error("Unknown component. Run freeui list to find its slug.");
  return item;
}

export async function componentInfo(item) {
  const root = join(sourceRoot, item.slug);
  const entries = await readdir(root, {recursive: true, withFileTypes: true});
  const files = entries.filter(entry => entry.isFile())
    .map(entry => relative(root, join(entry.parentPath, entry.name)).split("\\").join("/")).sort();
  return {
    ...item, files, install: "freeui add " + item.slug,
    installWithNpx: `npx ${manifest.name}@${manifest.version} add ${item.slug}`,
  };
}

export async function readSource(item, file, offset = 0) {
  const {files} = await componentInfo(item);
  if (!files.includes(file)) throw new Error("Choose a file listed by get_component.");
  if (!/\.(?:html|css|js|mjs|tsx?|jsx|svg|json|txt|md)$/i.test(file)) {
    throw new Error("This is a binary asset. Copy the full bundle with freeui add " + item.slug + ".");
  }
  const source = await readFile(join(sourceRoot, item.slug, file), "utf8");
  if (offset > source.length) throw new Error("Offset exceeds file length.");
  const text = source.slice(offset, offset + 12000);
  const end = offset + text.length;
  return {file, text, nextOffset: end < source.length ? end : null};
}
