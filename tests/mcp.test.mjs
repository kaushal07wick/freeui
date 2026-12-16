import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { request } from "node:http";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

import cli from "../packages/cli/package.json" with { type: "json" };

const serverBin = fileURLToPath(new URL("../packages/mcp/bin/freeui-mcp.mjs", import.meta.url));
const clientInfo = {name: "freeui-check", version: "1.0.0"};

test("stdio exposes the installed catalog, exact files and paged source", {timeout: 20_000}, async t => {
  const client = new Client(clientInfo);
  t.after(() => client.close());
  await client.connect(new StdioClientTransport({command: process.execPath, args: [serverBin]}));
  assert.equal(client.getServerVersion().name, "freeui");
  const {tools} = await client.listTools();
  assert.deepEqual(tools.map(tool => tool.name).sort(), ["get_component", "read_source", "search_components"]);
  assert.ok(tools.every(tool => tool.annotations.readOnlyHint));
  const call = (name, args) => client.callTool({name, arguments: args});
  async function data(name, args) {
    const result = await call(name, args);
    assert.ok(!result.isError, result.content[0].text);
    return JSON.parse(result.content[0].text);
  }

  const catalogUrl = new URL(import.meta.resolve("@kaushal1234/freeui-cli/catalog.json"));
  const entries = JSON.parse(await readFile(catalogUrl, "utf8"));
  assert.deepEqual((await data("search_components", {})).map(item => item.slug), entries.map(item => item.slug));
  assert.ok((await data("search_components", {query: "3D chart"})).some(entry => entry.slug === "activity-skyline"));
  assert.deepEqual(await data("search_components", {query: "nothing123matches"}), []);
  const shutter = await data("get_component", {slug: "shop-shutter"});
  assert.ok(shutter.files.includes("ShopShutter.tsx"));
  assert.equal(shutter.install, "freeui add shop-shutter");
  assert.equal(shutter.installWithNpx, `npx ${cli.name}@${cli.version} add shop-shutter`);

  const slug = "sand-footer";
  const file = "sand-footer.js";
  const expected = await readFile(new URL(slug + "/" + file, catalogUrl), "utf8");
  let text = "", offset = 0;
  do {
    const page = await data("read_source", {slug, file, offset});
    text += page.text;
    offset = page.nextOffset;
    if (offset !== null) assert.equal(offset, text.length);
  } while (offset !== null);
  assert.equal(text, expected);
  for (const [name, args] of [
    ["get_component", {slug:"missing-component"}],
    ["read_source", {slug, file:"../catalog.json"}],
    ["read_source", {slug, file:"assets/terrain-day.webp"}],
    ["read_source", {slug, file, offset: expected.length + 1}],
  ]) {
    assert.equal((await call(name, args)).isError, true);
  }
});

test("local HTTP supports an agent connection and validates the request host and origin", {timeout: 20_000}, async t => {
  const child = spawn(process.execPath, [serverBin, "--http", "0"], {stdio:["ignore", "ignore", "pipe"]});
  t.after(() => child.kill());
  const [line] = await once(child.stderr, "data", {signal: AbortSignal.timeout(8000)});
  const url = new URL(line.toString().trim().match(/http:\/\/127\.0\.0\.1:\d+\/mcp$/)[0]);
  const client = new Client(clientInfo);
  t.after(() => client.close());
  await client.connect(new StreamableHTTPClientTransport(url));
  const result = await client.callTool({name: "get_component", arguments: {slug:"koi-pond"}});
  assert.ok(JSON.parse(result.content[0].text).files.includes("index.html"));
  assert.equal((await fetch(new URL("/elsewhere", url))).status, 404);
  assert.equal((await fetch(url, {headers:{Origin: "https://example.org"}})).status, 403);
  const status = await new Promise((resolve, reject) => {
    request(url, {headers: {Host: "example.org"}}, res => {
      res.resume();
      resolve(res.statusCode);
    }).on("error", reject).end();
  });
  assert.equal(status, 403);
});
