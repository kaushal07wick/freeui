import { posix as path } from "node:path";
import { bundleFiles } from "./bundle-files.ts";
import type { NativeEntry } from "./native-catalog.ts";
import type { ReactEntry } from "./react-catalog.ts";

type Entry = NativeEntry | ReactEntry;

export function registrySummary(item: Entry) {
  return {
    name: item.slug, type: "variants" in item ? "registry:block" : "registry:component", title: item.name,
    description: item.description, categories: [item.category],
  };
}

// Registry file contents are UTF-8. Inline local media in the sources that refer to it.
const mediaTypes: Record<string, string> = {
  ".gif": "image/gif", ".wav": "audio/wav", ".jpg": "image/jpeg", ".mp3": "audio/mpeg", ".png": "image/png", ".webp": "image/webp",
  ".wasm": "application/wasm", ".splinecode": "application/octet-stream", ".ttf": "font/ttf", ".woff2": "font/woff2",
};

export async function registryItem(item: Entry) {
  const source = await bundleFiles(item);
  const assets = Object.entries(source).filter(([name]) => mediaTypes[path.extname(name)])
    .map(([name, bytes]) => ({ name, url: "data:" + mediaTypes[path.extname(name)] + ";base64," + bytes.toString("base64") }));
  const native = "variants" in item;
  // The ~/ prefix keeps public at the project root when a project also has src/.
  const target = (native ? "~/public/freeui/" : "@components/freeui/") + item.slug + "/";
  const used = new Set<string>();
  const files = Object.entries(source).filter(([name]) => !mediaTypes[path.extname(name)]).map(([name, bytes]) => {
    const text = bytes.toString("utf8");
    if (!Buffer.from(text).equals(bytes)) throw new Error("Unknown binary format in " + item.slug + "/" + name);
    let content = text;
    if (/\.(?:html|css|js|mjs|tsx?|svg|json)$/.test(name)) {
      for (const asset of assets) {
        const ref = path.relative(path.dirname(name), asset.name);
        if (!text.includes(ref)) continue;
        const escaped = ref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const match = new RegExp(`(?<![\\w./-])(?:\\./)?${escaped}(?![\\w./-])`, "g");
        content = content.replace(match, () => { used.add(asset.name); return asset.url; });
      }
    }
    // Keep optional engine source outside the host application's TypeScript compilation.
    const file = native && name.endsWith(".ts") ? name + ".txt" : name;
    return { path: item.slug + "/" + file, target: target + file, type: "registry:file", content };
  });
  for (const asset of assets) {
    if (!used.has(asset.name)) throw new Error("No source reference for " + item.slug + "/" + asset.name);
  }
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...registrySummary(item), files,
    ...("runtime" in item ? { dependencies: [item.runtime] } : {}),
    docs: native ? `Serve your public directory and open /freeui/${item.slug}/index.html.`
      + (assets.length ? " Images, fonts, and other binary assets are embedded in the source as data URLs." : "")
      : `Import ${item.symbol} from the freeui/${item.slug} folder in your components directory.`,
  };
}
