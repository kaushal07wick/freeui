import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile, mkdir, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { nativeCatalog } from "../apps/docs/src/examples/native-catalog.ts";
import { reactCatalog } from "../apps/docs/src/examples/react-catalog.ts";

test("published CLI lists and installs every catalog entry from its tarball", async t => {
  const tmp = await mkdtemp(join(tmpdir(), "freeui-cli-test-"));
  t.after(() => rm(tmp, { recursive: true, force: true }));
  const project = join(tmp, "consumer");
  await mkdir(project);
  await writeFile(join(project, "package.json"), '{"private":true}');
  const filename = execFileSync("npm", ["pack", "-w", "@kaushal1234/freeui-cli", "--silent", "--pack-destination", tmp], {encoding: "utf8"}).trim().split("\n").at(-1);
  execFileSync("npm", ["install", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", join(tmp, filename)], {cwd: project});
  const run = (...args) => execFileSync(process.execPath, [join(project, "node_modules/@kaushal1234/freeui-cli/bin/freeui.mjs"), ...args], {cwd: project, encoding: "utf8"});
  const listing = execFileSync("npm", ["exec", "--offline", "--", "freeui", "list"], {cwd: project, encoding: "utf8"});
  const entries = [...nativeCatalog, ...reactCatalog];
  assert.deepEqual(listing.trim().split("\n").map(line => line.split(/\s+/)[0]), entries.map(item => item.slug).sort());
  assert.match(run("list", "3D", "chart"), /activity-skyline/);
  const matches = run("list", "animated", "background");
  assert.equal(run("search", "animated", "background"), matches);
  assert.match(matches, /sand-footer/);
  const info = JSON.parse(run("info", "orange-grid"));
  assert.equal(info.category, "Footers");
  assert.equal(info.install, "freeui add orange-grid");
  assert.ok(info.files.includes("orange-grid.js"));
  assert.ok(!info.files.includes("charged-bars.js"));
  for (const item of entries) {
    run("add", item.slug);
    const folder = join(project, item.slug);
    assert.match(await readFile(join(folder, "FreeUI-LICENSE.txt"), "utf8"), /MIT License/);
    if ("variants" in item) {
      for (const variant of Object.values(item.variants)) assert.ok((await stat(join(folder, variant))).size > 0);
    } else {
      const name = item.sourceDir ? item.slug : item.symbol;
      assert.ok((await stat(join(folder, name + ".tsx"))).size > 0);
      assert.match(await readFile(join(folder, "index.ts"), "utf8"), /import ".+\.css"/);
    }
  }
  const inset = join(project, "recessed-inset");
  assert.match(await readFile(join(inset, "Usage.tsx"), "utf8"), /from "\.\/recessed-inset"/);
  assert.ok((await stat(join(inset, "inset-sidebar.css"))).size > 0);
  const robot = join(project, "cursor-robot", "assets");
  for (const name of ["robot.splinecode", "spline.mjs", "process.wasm"]) assert.ok((await stat(join(robot, name))).size > 0);
  await writeFile(join(project, "turntable/index.html"), "user edit");
  assert.throws(() => run("add", "turntable"), /Already exists/);
  assert.equal(await readFile(join(project, "turntable/index.html"), "utf8"), "user edit");
  const bad = spawnSync(process.execPath, [join(project, "node_modules/@kaushal1234/freeui-cli/bin/freeui.mjs"), "add", "../outside"], {cwd: project});
  assert.notEqual(bad.status, 0);
  assert.match(bad.stderr.toString(), /Unknown component/);
});
