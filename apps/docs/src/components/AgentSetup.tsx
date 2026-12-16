import { useState, type KeyboardEvent } from "react";
import { ChevronRightIcon } from "@primer/octicons-react";
import { CopyButton } from "./CopyButton";
import { base, tabIcon } from "../site";
import cliPackage from "../../../../packages/cli/package.json";
import reactPackage from "../../../../packages/react/package.json";
import mcpPackage from "../../../../packages/mcp/package.json";

const packages = [cliPackage, reactPackage, mcpPackage];
const pack = "npm pack " + packages.map(pkg => "-w " + pkg.name).join(" ");
const installTarballs = "npm install " + packages.map(pkg =>
  "/path/to/freeui/" + pkg.name.slice(1).replace("/", "-") + "-" + pkg.version + ".tgz"
).join(" ");
const tabs = ["Claude", "Codex", "Gemini", "npm", "MCP"] as const;
type Tab = typeof tabs[number];
const register = {
  Claude: "claude mcp add --transport stdio --scope user freeui --",
  Codex: "codex mcp add freeui --",
  Gemini: "gemini mcp add --scope user --transport stdio freeui",
};
const clients = {Claude: "Claude Code", Codex: "Codex", Gemini: "Gemini CLI"};
const ask = "Find an animated background in FreeUI. Show me its source files and the command to install it.";
const logo = (tab: Tab) => base + "/brands/" + tab.toLowerCase() + ".svg";

function Snippet({text, label, prompt = false}: {text: string; label: string; prompt?: boolean}) {
  return <div className="agent-snippet">
    <div className="agent-snippet-bar">
      <span>{prompt ? "Prompt" : "Terminal"}</span>
      <CopyButton key={text} text={text} label={"Copy " + label} iconOnly />
    </div>
    <pre><code>{text}</code></pre>
  </div>;
}

export function AgentSetup() {
  const [tab, setTab] = useState<Tab>("Claude");
  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const index = tabs.indexOf(tab);
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setTab(tabs[next]);
    document.getElementById("agent-tab-" + tabs[next])?.focus();
  }
  return <article className="agent-guide">
    <header className="agent-intro">
      <div>
        <a className="agent-docs-link" href={base + "/guides/installation/"}>Docs</a>
        <h1>CLI &amp; MCP</h1>
        <p>Find components, read their source, and add them to your project through your coding agent or terminal.</p>
      </div>
      <div className="agent-pair">
        <span className="agent-brand-tile"><img className="agent-f" src={tabIcon + "#brand"} alt="FreeUI" /></span>
        <span className="agent-connector" aria-hidden="true"></span>
        <span className="agent-brand-tile"><img key={tab} className="agent-product" data-brand={tab} src={logo(tab)} alt={tab + " logo"} /></span>
      </div>
    </header>
    <div className="agent-tabs" role="tablist" aria-label="Setup method">
      {tabs.map(name => <button type="button" key={name} role="tab" id={"agent-tab-" + name} aria-selected={name === tab}
        aria-controls="agent-steps" tabIndex={name === tab ? 0 : -1} onClick={() => setTab(name)} onKeyDown={navigate}>
        <img src={logo(name)} alt="" />{name}
      </button>)}
    </div>
    <section id="agent-steps" role="tabpanel" aria-labelledby={"agent-tab-" + tab}>
      <details className="agent-prep"><summary><ChevronRightIcon size={15} /> Prepare your local checkout</summary>
        <p>Run these commands once in the FreeUI repository with Node.js 24 or later.</p>
        <Snippet text={"npm ci\nnpm run build:catalog"} label="preparation commands" />
      </details>
      {tab === "npm" ? <>
        <h2>Install from the terminal</h2>
        <p>Run the workspace CLI from your FreeUI checkout. Search the catalog, inspect a component, then copy it into a new folder.</p>
        <Snippet text={"npm exec --offline -- freeui search animated background\nnpm exec --offline -- freeui info koi-pond\nnpm exec --offline -- freeui add koi-pond"} label="CLI commands" />
        <h3>Use the packages in another project</h3>
        <p>Pack the local builds in the FreeUI repository.</p>
        <Snippet text={pack} label="pack command" />
        <p>Switch to your app and replace <code>/path/to/freeui</code> with your checkout path.</p>
        <Snippet text={installTarballs} label="npm install command" />
      </> : tab === "MCP" ? <>
        <h2>Connect an MCP client</h2>
        <p>Start the server in your FreeUI checkout and keep this terminal open.</p>
        <Snippet text="npm exec --offline -- freeui-mcp --http" label="server command" />
        <h3>Set the server URL</h3>
        <p>Choose <strong>Streamable HTTP</strong> in your client and enter the local endpoint.</p>
        <div className="agent-url"><code>http://127.0.0.1:4340/mcp</code><CopyButton text="http://127.0.0.1:4340/mcp" label="Copy server URL" iconOnly /></div>
      </> : <>
        <h2>Connect {clients[tab]}</h2>
        <p>Run this from your FreeUI checkout. {clients[tab]} will start the local MCP server when you open a session.</p>
        <Snippet text={register[tab] + ' node "$PWD/packages/mcp/bin/freeui-mcp.mjs"'} label={"connect " + tab.toLowerCase()} />
        {tab === "Gemini" && <p>Open Gemini in a trusted project and run <code>gemini mcp list</code> in your terminal to check the connection.</p>}
        <h3>Try it in a conversation</h3>
        <p>Open a new session and ask {clients[tab]} to find something in the library.</p>
        <Snippet text={ask} label="example prompt" prompt />
      </>}
    </section>
  </article>;
}
