import { useState } from "react";
import { CopyButton } from "./CopyButton";

import cliPackage from "../../../../packages/cli/package.json";
import reactPackage from "../../../../packages/react/package.json";
import mcpPackage from "../../../../packages/mcp/package.json";

const packages = [cliPackage, reactPackage, mcpPackage];
const pack = "npm pack " + packages.map(pkg => "-w " + pkg.name).join(" ");
const installTarballs = "npm install " + packages.map(pkg =>
  "/path/to/freeui/" + pkg.name.slice(1).replace("/", "-") + "-" + pkg.version + ".tgz"
).join(" ");
const prepare = "npm ci\nnpm run build:catalog";
const http = "http://127.0.0.1:4340/mcp";
const serve = "npm exec --offline -- freeui-mcp --http";
const tabs = ["CLI", "npm", "Claude Code", "Codex", "Cursor", "Lovable", "MCP"] as const;
type Tab = typeof tabs[number];
type Step = { title: string; text: string; code?: string };
const ask = "Find an animated FreeUI background. Show me its source files and the command to add it to my project.";

function instructions(tab: Tab): Step[] {
  if (tab === "CLI") return [
    { title: "Find a component", text: "From your FreeUI checkout, search by name, category, or keyword.", code: "npm exec --offline -- freeui search animated background" },
    { title: "Inspect and install", text: "Inspect the file list, then copy the complete example into a new folder.", code: "npm exec --offline -- freeui info koi-pond\nnpm exec --offline -- freeui add koi-pond" },
  ];
  if (tab === "npm") return [
    {title: "Pack the local build", text: "Create the three npm tarballs from the root of your FreeUI checkout.", code: pack},
    {title: "Install the packages in your app", text: "Replace /path/to/freeui with your checkout. npm will install the local versions together.", code: installTarballs},
    {title: "Import a React component", text: "Import the shared styles once in your app.", code: 'import { ShopShutter } from "@kaushal1234/freeui";\nimport "@kaushal1234/freeui/styles.css";'},
  ];
  if (tab === "Lovable") return [
    {title: "Use a FreeUI component in Lovable", text: "Open a component in the catalog and choose Copy prompt. Download its source ZIP and attach the files in Lovable so the agent can work with this dev version."},
    {title: "Remote MCP connection", text: "Lovable needs a publicly reachable server URL. FreeUI currently runs on your machine. Direct Lovable MCP setup will be available when a hosted endpoint is released."},
  ];
  if (tab === "Claude Code" || tab === "Codex") {
    const command = tab === "Codex" ? "codex mcp add freeui --" : "claude mcp add --transport stdio --scope user freeui --";
    return [
      {title: "Connect " + tab, text: "Run this from the FreeUI checkout. The client saves the absolute path and starts the local server when needed.", code: command + ' node "$PWD/packages/mcp/bin/freeui-mcp.mjs"'},
      {title: "Try it in a conversation", text: "Start a new session with the server enabled.", code: ask},
    ];
  }
  return [
    {title: "Start the local server", text: "Leave this terminal running while your client uses FreeUI.", code: serve},
    tab === "Cursor"
      ? {title: "Configure Cursor", text: "Add this server to the mcpServers object in .cursor/mcp.json.", code: JSON.stringify({mcpServers:{freeui:{url:http}}}, null, 2)}
      : {title: "Connect an MCP client", text: "Choose Streamable HTTP and enter this URL.", code: http},
    {title: "Try it in a conversation", text: "The server can search the catalog, list assets, and read source files.", code: ask},
  ];
}

export function AgentSetup() {
  const [active, setActive] = useState<Tab>("CLI");
  return <section className="agent-setup" aria-label="FreeUI setup">
    <div className="agent-tabs" role="tablist" aria-label="Setup method">
      {tabs.map((tab, i) => <button key={tab} type="button" role="tab" id={"agent-tab-" + i}
        aria-controls="agent-steps" aria-selected={tab === active} tabIndex={tab === active ? 0 : -1}
        onClick={() => setActive(tab)} onKeyDown={event => {
          const offset = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
          if (!offset && event.key !== "Home" && event.key !== "End") return;
          event.preventDefault();
          const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (i + offset + tabs.length) % tabs.length;
          setActive(tabs[next]);
          document.getElementById("agent-tab-" + next)?.focus();
        }}>{tab}</button>)}
    </div>
    <div id="agent-steps" role="tabpanel" aria-labelledby={"agent-tab-" + tabs.indexOf(active)}>
      <ol>{[...(active === "Lovable" ? [] : [{title: "Prepare the dev catalog", text: "Run once in the FreeUI repository with Node.js 24 or later.", code: prepare}]), ...instructions(active)].map(step =>
        <li key={step.title}><h2>{step.title}</h2><p>{step.text}</p>
          {step.code && <div className="agent-code"><pre><code>{step.code}</code></pre><CopyButton text={step.code} label={"Copy " + step.title.toLowerCase()} iconOnly /></div>}
        </li>)}</ol>
    </div>
  </section>;
}
