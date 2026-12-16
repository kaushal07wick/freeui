#!/usr/bin/env node
import { lstatSync } from "node:fs";
import { cp, mkdtemp, rename, rm } from "node:fs/promises";
import { join, resolve } from "node:path";

import { sourceRoot, loadCatalog, searchCatalog, findComponent, componentInfo } from "../lib/catalog.mjs";

const help = `FreeUI component installer

  freeui list [search]      Find components by name, category, or keyword
  freeui search <words>     Search the same catalog used by the FreeUI MCP server
  freeui info <slug>        Print metadata and the source file list as JSON
  freeui add <slug>         Copy a component into ./<slug>/`;

async function run([command, ...args]) {
  if (!command || command === "--help" || command === "-h") return console.log(help);
  const catalog = await loadCatalog();
  if (command === "list" || command === "search") {
    const matches = searchCatalog(catalog, args.join(" "));
    if (!matches.length) throw new Error("No matching components. Run freeui list to see all names.");
    for (const item of matches) console.log(item.slug.padEnd(25), item.name, "·", item.category);
    return;
  }
  if (!["info", "add"].includes(command) || args.length !== 1) throw new Error(help);
  const item = findComponent(catalog, args[0]);
  if (command === "info") return console.log(JSON.stringify(await componentInfo(item), null, 2));
  const target = resolve(item.slug);
  const exists = () => new Error("Already exists: " + target + ". Choose another working directory.");
  if (lstatSync(target, { throwIfNoEntry: false })) throw exists();
  const stage = await mkdtemp(resolve(".freeui-"));
  try {
    const files = join(stage, "files");
    await cp(join(sourceRoot, item.slug), files, { recursive: true });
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
