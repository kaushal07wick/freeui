import { copyFile, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { nativeCatalog } from "../../apps/docs/src/examples/native-catalog.ts";
import { prepareGhostboardMarks } from "../../collections/ghostboard-marks/prepare.mjs";
import { reactCatalog } from "../../apps/docs/src/examples/react-catalog.ts";

const root = fileURLToPath(new URL("../../", import.meta.url));
const output = fileURLToPath(new URL("./dist/", import.meta.url));
const publicDir = join(root, "apps/docs/public");
await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const item of nativeCatalog) {
  await cp(join(publicDir, "lab", item.slug), join(output, item.slug), { recursive: true });
}
await prepareGhostboardMarks(output);
for (const item of reactCatalog) {
  const target = join(output, item.slug);
  const source = join(root, item.sourceDir ?? "packages/react/src/components");
  const name = item.sourceDir ? item.slug : item.symbol;
  await mkdir(target);
  await copyFile(join(source, name + ".tsx"), join(target, name + ".tsx"));
  await writeFile(join(target, "index.ts"), `import "./${name}.css";\nexport * from "./${name}";\n`);
  await copyFile(join(source, name + ".css"), join(target, name + ".css"));
  if (item.slug === "recessed-inset") {
    const demo = join(root, "apps/docs/src/examples/controls");
    const usage = await readFile(join(demo, "recessed-inset.tsx"), "utf8");
    await writeFile(join(target, "Usage.tsx"), usage.replace("../../../../../" + item.sourceDir + "/", "./"));
    await copyFile(join(demo, "inset-sidebar.css"), join(target, "inset-sidebar.css"));
  }
  if (item.slug === "connection-badge" || item.slug === "recessed-inset") await copyFile(join(source, "Phosphor-LICENSE"), join(target, "Phosphor-LICENSE"));
  if (item.slug === "shop-shutter") {
    for (const file of ["wordmark.svg", "shutter-halftone.svg", "shutter-enamel.svg"])
      await copyFile(join(publicDir, file), join(target, file));
  }
}
const catalog = [...reactCatalog, ...nativeCatalog].map(({slug, name, category, keywords, description}) => ({slug, name, category, keywords, description}));
for (const { slug } of catalog) {
  await copyFile(join(root, "LICENSE"), join(output, slug, "FreeUI-LICENSE.txt"));
}
await writeFile(join(output, "catalog.json"), JSON.stringify(catalog.sort((a, b) => a.slug.localeCompare(b.slug))));
