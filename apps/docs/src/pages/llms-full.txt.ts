import type { APIRoute } from "astro";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { base, catalog, cli, inPublishedCli, repo } from "../site";
import reactReadme from "../../../../packages/react/README.md?raw";

const lab = fileURLToPath(new URL("public/lab/", import.meta.resolve("@freeui/docs/package.json")));

export const GET: APIRoute = ({ site }) => {
  const root = new URL(base + "/", site).href;
  const lines = [
    "# FreeUI component reference", "",
    `> Installation, variants, and usage notes for all ${catalog.length} FreeUI components. Use the [compact index](${root}llms.txt) to find a component by name or category.`, "",
    "## Install a component", "",
    `Use Node.js 22 or later with the FreeUI CLI. Run \`npx ${cli}@latest search <words>\` to search the catalog, \`npx ${cli}@latest info <slug>\` for its file list, and \`npx ${cli}@latest add <slug>\` to copy it into a new folder. Keep the bundled license notices with the source.`, "",
    `From a project configured for shadcn, run \`npx shadcn@latest add ${root}r/<slug>.json\`. Standalone demos install under \`public/freeui/<slug>/\`. React source installs into the project's configured components directory.`, "",
    `To search by namespace, add \`"@freeui": "${root}r/{name}.json"\` under \`registries\` in \`components.json\`. Run \`npx shadcn@latest search @freeui --query koi\` or \`npx shadcn@latest add @freeui/koi-pond\`.`, "",
    "Standalone demos can also be downloaded as ZIP files. Serve the extracted folder with a local HTTP server so scripts, fonts, and artwork resolve relative to index.html.", "",
    "## React package", "", reactReadme.replace(/^# [^\n]*\n/, "").trim(), "",
    "## Use an agent", "",
    "For an MCP client that supports stdio, set the command to `npx` and the arguments to `[\"-y\", \"@kaushal1234/freeui-mcp@latest\"]`. The server uses the locally installed catalog.", "",
    "Use `search_components` to find a slug, `get_component` to list its files, and `read_source` to read a text file. Pass the returned `nextOffset` as the next `offset` until it is null. Copy binary assets with the CLI.", "",
    `[React installation guide](${root}guides/installation/) · [CLI and MCP setup](${root}guides/cli-mcp/) · [Repository](${repo})`, "",
    "## Catalog", "",
    "Marks are small animated symbols drawn with ASCII characters, block glyphs, or Braille dots.",
  ];
  for (const item of [...catalog].sort((a, b) => a.category.localeCompare(b.category, "en") || a.name.localeCompare(b.name, "en"))) {
    const { name, slug, category, description } = item;
    lines.push("", "### " + name, "", description, "", `- Category: ${category}`, `- Slug: \`${slug}\``,
      `- [Live preview and code](${root}components/${slug}/)`,
      inPublishedCli(slug) ? `- CLI: \`npx ${cli}@latest add ${slug}\`` : `- shadcn: \`npx shadcn@latest add ${root}r/${slug}.json\``);
    if ("variants" in item) {
      lines.push(`- [Download the source and assets](${root}downloads/${slug}.zip)`);
      for (const [variant, file] of Object.entries(item.variants)) {
        lines.push(`- [${variant} example](${root}lab/${slug}/${file})`);
      }
      const readme = join(lab, slug, "README.md");
      if (existsSync(readme)) {
        const notes = readFileSync(readme, "utf8").replace(/^# [^\n]*\n/, "").trim();
        lines.push("", notes.replace(/^## /gm, "#### "));
      }
    } else {
      const directory = "sourceDir" in item ? item.sourceDir : "packages/react/src/components";
      const file = "sourceDir" in item ? slug : item.symbol;
      lines.push(`- [${item.symbol} React source](${repo}/blob/main/${directory}/${file}.tsx)`);
    }
  }
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
