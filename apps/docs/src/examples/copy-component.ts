import snapshotUrl from "./controls/dashboard-snapshot.webp?url";
import { strFromU8, unzipSync } from "fflate";
import license from "../../../../LICENSE?raw";
import { base, releaseArtwork } from "../site";
import type { FileSet } from "./source";

const assetTypes: Record<string, string> = {
  jpg: "image/jpeg", png: "image/png", webp: "image/webp", svg: "image/svg+xml",
  mjs: "text/javascript", wasm: "application/wasm", splinecode: "application/octet-stream",
  ttf: "font/ttf", woff2: "font/woff2",
};

async function fetchBytes(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not load component source.");
  return new Uint8Array(await response.arrayBuffer());
}

function dataUrl(bytes: Uint8Array, type: string) {
  return "data:" + type + ";base64," + btoa(strFromU8(bytes, true));
}

function embedAssets(source: string, files: Record<string, Uint8Array>) {
  for (const [path, bytes] of Object.entries(files)) {
    const type = assetTypes[path.split(".").pop()!];
    if (type && source.includes(path)) source = source.replaceAll(path, dataUrl(bytes, type));
  }
  return source;
}

export async function nativeCopy(slug: string, filename: string) {
  const files = unzipSync(await fetchBytes(base + "/downloads/" + slug + ".zip"));
  const doc = new DOMParser().parseFromString(embedAssets(strFromU8(files[filename]), files), "text/html");
  for (const link of doc.querySelectorAll('link[rel="stylesheet"]')) {
    const bytes = files[link.getAttribute("href")!];
    if (!bytes) throw new Error("Component stylesheet is missing.");
    const style = doc.createElement("style");
    style.textContent = "\n" + embedAssets(strFromU8(bytes), files) + "\n";
    link.replaceWith(style);
  }
  for (const externalScript of doc.querySelectorAll("script[src]")) {
    const bytes = files[externalScript.getAttribute("src")!];
    const script = bytes && strFromU8(bytes);
    if (!script) throw new Error("Component script is missing.");
    externalScript.remove();
    const inline = doc.createElement("script");
    inline.textContent = "\n" + script.replace(/<\/script/gi, "<\\/script") + "\n";
    doc.body.append(inline);
  }
  const notices = Object.entries(files).filter(([path]) => path.endsWith(".txt")).map(([, bytes]) => strFromU8(bytes)).join("\n\n");
  doc.head.append(doc.createComment("\n" + notices + "\n"));
  return "<!doctype html>\n" + doc.documentElement.outerHTML + "\n";
}

export async function reactCopy(shared: FileSet, example: FileSet) {
  let usage = example.usage.text.replace(/^import .*;\n/gm, "");
  usage = usage.replace("export default function Example", "function Example");
  const artUrls = new Set(usage.match(/https:\/\/[^"\s]+/g));
  for (const url of artUrls) {
    if (!url.startsWith(releaseArtwork)) continue;
    const bytes = await fetchBytes(base + "/" + url.slice(releaseArtwork.length));
    usage = usage.replaceAll(url, dataUrl(bytes, "image/svg+xml"));
  }
  if (example.usage.text.includes('import snapshot from "./dashboard-snapshot.webp?url"')) {
    const image = await fetchBytes(snapshotUrl);
    usage = "const snapshot = " + JSON.stringify(dataUrl(image, "image/webp")) + ";\n\n" + usage;
  }
  const css = [shared.css.text, example.styles?.text].filter(Boolean).join("\n");
  const cssLiteral = css.replaceAll("\\", "\\\\").replaceAll("`", "\\`").replaceAll("${", "\\${");
  return [
    "/*\n" + [license.trim(), shared.notice?.text].filter(Boolean).join("\n\n") + "\n*/",
    ...(example.usage.text.match(/^import .* from "react";$/gm) ?? []),
    shared.tsx.text.replace(/^import ["']\.\/[^"']+\.css["'];?$/gm, "").trimEnd(),
    "const styles = `\n" + cssLiteral + "`;", usage.trimEnd(),
    "export default function App() {\n  return (\n    <>\n      <style>{styles}</style>\n      <Example />\n    </>\n  );\n}\n",
  ].join("\n\n");
}
