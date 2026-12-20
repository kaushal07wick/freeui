import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import type { NativeEntry } from "./native-catalog.ts";
import type { ReactEntry } from "./react-catalog.ts";

const docs = fileURLToPath(new URL(".", import.meta.resolve("@freeui/docs/package.json")));
const root = join(docs, "../..");

export async function bundleFiles(item: ReactEntry | NativeEntry) {
  const files: Record<string, Buffer> = {};
  if ("variants" in item) {
    const dir = join(docs, "public/lab", item.slug);
    for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const path = join(entry.parentPath, entry.name);
      files[relative(dir, path).split("\\").join("/")] = await readFile(path);
    }
  } else {
    const dir = join(root, "sourceDir" in item ? item.sourceDir : "packages/react/src/components");
    const name = "sourceDir" in item ? item.slug : item.symbol;
    for (const ext of [".css", ".tsx"]) files[name + ext] = await readFile(join(dir, name + ext));
    files["index.ts"] = Buffer.from(`import "./${name}.css";\nexport * from "./${name}";\n`);
    if ("runtime" in item) {
      for (const ext of [".original.js", ".original.d.ts"]) files[name + ext] = await readFile(join(dir, name + ext));
      const media = name + ".media.js";
      if ((await readdir(dir)).includes(media)) files[media] = await readFile(join(dir, media));
      const assets = name + ".assets";
      for (const file of await readdir(join(dir, assets))) files[assets + "/" + file] = await readFile(join(dir, assets, file));
      files["README.md"] = Buffer.from(`Install the runtime with \`npm install ${item.runtime} react react-dom\`. Import \`${name}\` from this folder's index.\n`);
    }
    if ("sourceDir" in item) files["Phosphor-LICENSE"] = await readFile(join(dir, "Phosphor-LICENSE"));
    if (item.slug === "recessed-inset") {
      const demos = join(docs, "src/examples/controls");
      const usage = await readFile(join(demos, "recessed-inset.tsx"), "utf8");
      files["Usage.tsx"] = Buffer.from(usage.replace("../../../../../" + item.sourceDir + "/", "./"));
      files["inset-sidebar.css"] = await readFile(join(demos, "inset-sidebar.css"));
    }
    if (item.slug === "shop-shutter") {
      for (const name of ["wordmark.svg", "shutter-halftone.svg", "shutter-enamel.svg"])
        files[name] = await readFile(join(docs, "public", name));
    }
  }
  files["FreeUI-LICENSE.txt"] = await readFile(join(root, "LICENSE"));
  return files;
}
