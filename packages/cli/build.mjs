import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { nativeCatalog } from "../../apps/docs/src/examples/native-catalog.ts";
import { reactCatalog } from "../../apps/docs/src/examples/react-catalog.ts";
import { bundleFiles } from "../../apps/docs/src/examples/bundle-files.ts";

const output = fileURLToPath(new URL("./dist/", import.meta.url));
await rm(output, { recursive: true, force: true });
for (const item of [...nativeCatalog, ...reactCatalog]) {
  for (const [name, bytes] of Object.entries(await bundleFiles(item))) {
    const target = join(output, item.slug, name);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, bytes);
  }
}
const catalog = [...reactCatalog, ...nativeCatalog].map(({slug, name, category, keywords, description}) => ({slug, name, category, keywords, description}));
await writeFile(join(output, "catalog.json"), JSON.stringify(catalog.sort((a, b) => a.slug.localeCompare(b.slug))));
