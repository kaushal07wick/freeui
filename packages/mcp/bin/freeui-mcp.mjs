#!/usr/bin/env node
import { createServer } from "node:http";
import { McpServer, createMcpHandler } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { toNodeHandler, localhostHostValidation, localhostOriginValidation } from "@modelcontextprotocol/node";
import { z } from "zod";
import { loadCatalog, searchCatalog, findComponent, componentInfo, readSource } from "@kaushal1234/freeui-cli/catalog";
import manifest from "../package.json" with { type: "json" };

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log("freeui-mcp                  Start the stdio server\nfreeui-mcp --http [port]    Serve /mcp on 127.0.0.1 (default port 4340)");
  process.exit(0);
}
const catalog = await loadCatalog();
const result = value => ({content: [{type: "text", text: JSON.stringify(value)}]});
const annotations = { readOnlyHint: true, openWorldHint: false };

function createFreeUIServer() {
  const server = new McpServer({name: "freeui", version: manifest.version});
  server.registerTool("search_components", {
    description: "Find FreeUI components, backgrounds and footers by keyword. Omit query to browse the catalog.",
    inputSchema: z.object({query: z.string().optional()}), annotations,
  }, ({query}) => result(searchCatalog(catalog, query).map(({slug, name, category}) => ({slug, name, category}))));
  server.registerTool("get_component", {
    description: "Get a component description, bundled files and installation commands. Use installWithNpx in a project that does not have the FreeUI CLI installed.",
    inputSchema: z.object({slug: z.string()}), annotations,
  }, async ({slug}) => result(await componentInfo(findComponent(catalog, slug))));
  server.registerTool("read_source", {
    description: "Read a bundled text file by its exact catalog path. Pass nextOffset as offset to read the next page.",
    inputSchema: z.object({slug: z.string(), file: z.string(), offset: z.number().int().nonnegative().optional()}), annotations,
  }, async ({slug, file, offset}) => result(await readSource(findComponent(catalog, slug), file, offset)));
  return server;
}

if (!args.length) {
  await createFreeUIServer().connect(new StdioServerTransport());
} else if (args[0] === "--http" && args.length <= 2) {
  const port = Number(args[1] ?? 4340);
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error("Invalid HTTP port.");
  const handler = toNodeHandler(createMcpHandler(createFreeUIServer));
  const validHost = localhostHostValidation();
  const validOrigin = localhostOriginValidation();
  const http = createServer(async (req, res) => {
    if (!validHost(req, res) || !validOrigin(req, res)) return;
    if (req.url !== "/mcp") { res.writeHead(404).end(); return; }
    try { await handler(req, res); }
    catch { if (!res.headersSent) res.writeHead(500); res.end(); }
  });
  http.listen(port, "127.0.0.1", () => console.error("FreeUI MCP listening on http://127.0.0.1:" + http.address().port + "/mcp"));
} else {
  console.error("Use freeui-mcp --help to see the available transports.");
  process.exitCode = 1;
}
