import type { APIRoute } from "astro";
import { base, catalog, cli, repo } from "../site";

export const GET: APIRoute = ({ site }) => {
  const root = new URL(base + "/", site);
  const lines = [
    "# FreeUI",
    "",
    "> An open-source library of interactive React and standalone HTML components, backgrounds, and footers. Every catalog entry includes editable source.",
    "",
    `Use Node.js 22 or later to run \`npx ${cli}@latest add <slug>\`. The slug is the last segment of each component URL. The CLI copies the component, styles, assets, and license notices into your project.`,
    "",
    "Standalone HTML entries also offer a source ZIP on their component page. For React 19, `@kaushal1234/freeui` exports `ShopShutter` and `AssistantOrb`. Import `@kaushal1234/freeui/styles.css` for their styles.",
    "",
    "Agents can use the local FreeUI MCP server to search the catalog, inspect an entry’s files, and read its text source. Follow the CLI and MCP guide for setup.",
    "",
    "## Guides",
    "",
    `- [Component library](${root}components/) — Browse live previews.`,
    `- [Installation](${root}guides/installation/) — Install React exports or copy a standalone component.`,
    `- [CLI and MCP](${root}guides/cli-mcp/) — Set up FreeUI in the terminal, Claude Code, Codex, or Gemini CLI.`,
    `- [GitHub repository](${repo}) — Source, package documentation, and license.`,
  ];
  for (const category of [...new Set(catalog.map(item => item.category))].sort()) {
    lines.push("", "## " + category, "");
    const entries = catalog.filter(item => item.category === category).sort((a, b) => a.name.localeCompare(b.name, "en"));
    for (const { name, slug, description } of entries) {
      lines.push(`- [${name}](${root}components/${slug}/) — ${description}`);
    }
  }
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
