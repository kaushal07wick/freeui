import type { APIRoute } from "astro";
import { base, catalog, cli, repo } from "../site";

export const GET: APIRoute = ({ site }) => {
  const root = new URL(base + "/", site);
  const lines = [
    "# FreeUI",
    "",
    `> FreeUI is an open-source library of ${catalog.length} interactive components, backgrounds, and footers for React and standalone HTML. Each entry has a live demo and editable source.`,
    "",
    "Install the CLI once with `npm install -g freeui-cli` and run `freeui list`. For the React package and CLI together, run `npx addfmb freeui`.", "",
    `Use Node.js 22 or later to run \`${cli} add <slug>\`. The slug is the last segment of each component URL. The CLI copies the component, styles, assets, and license notices into your project.`,
    "",
    "Standalone HTML entries also offer a source ZIP on their component page. For React 19, `@kaushal1234/freeui` exports `KoiPond`, `Folders`, `SandFooter`, `ShopShutter`, and `AssistantOrb`. Version 0.6.0 adds `ConfidentialFolder`, `DynamicInfo`, `IOKnob`, and `SocialLinksButton`. Import `@kaushal1234/freeui/styles.css` for their styles.",
    "",
    `In a shadcn project, install editable source with \`npx shadcn@latest add ${root}r/<slug>.json\`.`,
    "",
    "Agents can use the local FreeUI MCP server to search the catalog, inspect an entry’s files, and read its text source. Follow the CLI and MCP guide for setup.",
    "",
    "## Guides",
    "",
    `- [Component library](${root}components/) — Browse live previews.`,
    `- [Installation](${root}guides/installation/) — Install React exports or copy a standalone component.`,
    `- [CLI and MCP](${root}guides/cli-mcp/) — Set up FreeUI in the terminal, Claude Code, Codex, or Gemini CLI.`,
    `- [Full agent reference](${root}llms-full.txt) — Installation, variants, and usage notes for the entire catalog in one document.`,
    `- [GitHub repository](${repo}) — Source, package documentation, and license.`,
  ];
  for (const category of [...new Set(catalog.map(item => item.category))].sort()) {
    lines.push("", "## " + category, "");
    if (category === "Marks") lines.push("Marks are small animated symbols drawn with ASCII characters, block glyphs, or Braille dots.", "");
    const entries = catalog.filter(item => item.category === category).sort((a, b) => a.name.localeCompare(b.name, "en"));
    for (const { name, slug, description } of entries) {
      lines.push(`- [${name}](${root}components/${slug}/) — ${description}`);
    }
  }
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
