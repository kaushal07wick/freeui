#!/usr/bin/env node
import { lstatSync } from "node:fs";
import { cp, mkdtemp, readFile, rename, rm } from "node:fs/promises";
import { join, resolve } from "node:path";

const help = `FreeUI component installer

  freeui list [search]      Find components by name, category, or keyword
  freeui add <slug>         Copy a component into ./<slug>/`;

async function run([command, ...args]) {
  if (!command || command === "--help" || command === "-h") return console.log(help);
  const source = new URL("../dist/", import.meta.url);
  const catalog = JSON.parse(await readFile(new URL("catalog.json", source), "utf8"));
  if (command === "list") {
    const terms = args.join(" ").toLowerCase().split(/\s+/);
    const matches = catalog.filter(({slug, name, category, keywords = []}) => {
      const text = [slug, name, category, ...keywords].join(" ").toLowerCase();
      return terms.every(term => text.includes(term));
    });
    if (!matches.length) throw new Error("No matching components. Run freeui list to see all names.");
    for (const item of matches) console.log(item.slug.padEnd(25), item.name, "·", item.category);
    return;
  }
  if (command !== "add" || args.length !== 1) throw new Error(help);
  const item = catalog.find(entry => entry.slug === args[0]);
  if (!item) throw new Error("Unknown component. Run freeui list to find its slug.");
  const target = resolve(item.slug);
  const exists = () => new Error("Already exists: " + target + ". Choose another working directory.");
  if (lstatSync(target, { throwIfNoEntry: false })) throw exists();
  const stage = await mkdtemp(resolve(".freeui-"));
  try {
    const files = join(stage, "files");
    await cp(new URL(item.slug + "/", source), files, { recursive: true });
    if (lstatSync(target, { throwIfNoEntry: false })) throw exists();
    await rename(files, target);
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
  console.log("Added " + item.name + " to " + target);
}
run(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
