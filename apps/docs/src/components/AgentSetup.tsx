import { useState, type KeyboardEvent } from "react";
import { ChevronRightIcon } from "@primer/octicons-react";
import { CopyButton } from "./CopyButton";
import { base, cli, globalCli, install, tabIcon } from "../site";

const runMcp = "freeui-mcp";

const localUrl = "http://127.0.0.1:4340/mcp";
const stdioConfig = JSON.stringify({mcpServers: {freeui: {command: runMcp, args: []}}}, null, 2);
const tabs = ["Claude", "Codex", "Gemini", "npm", "MCP"] as const;
type Tab = typeof tabs[number];
const register = {
  Claude: "claude mcp add --transport stdio --scope user freeui -- " + runMcp,
  Codex: "codex mcp add freeui -- " + runMcp,
  Gemini: "gemini mcp add --scope user --transport stdio freeui " + runMcp,
};
const clients = {Claude: "Claude Code", Codex: "Codex", Gemini: "Gemini CLI"};
const ask = "Find an animated background in FreeUI. Show me its source files and the command to install it.";
const logo = (tab: Tab) => base + "/brands/" + tab.toLowerCase() + ".svg";

function Snippet({text, label, format = "Terminal"}: {text: string; label: string; format?: "Terminal" | "Prompt" | "JSON"}) {
  return <div className="agent-snippet">
    <div className="agent-snippet-bar">
      <span>{format}</span>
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
      {tab === "npm" ? <>
        <h2>Install from the terminal</h2>
        <p>With Node.js 22 or later, search the catalog, inspect a component, then copy its source into your project.</p>
        <Snippet text={globalCli + "\nfreeui list"} label="global CLI command" />
        <p>Or install just the CLI in your project.</p>
        <Snippet text={cli + " search animated background\n" + cli + " info koi-pond\n" + cli + " add koi-pond"} label="CLI commands" />
        <h3>Use the React package</h3>
        <p>Install FreeUI in a React 19 app to import its components. The package includes the catalog CLI for future installs.</p>
        <Snippet text={install + "\nnpm exec -- freeui list"} label="npm install command" />
      </> : tab === "MCP" ? <>
        <h2>Connect an MCP client</h2>
        <p>Run <code>npm install -g freeui-mcp</code> once with Node.js 22 or later. For a client that reads an <code>mcpServers</code> configuration, add this entry to let it launch FreeUI over stdio.</p>
        <Snippet text={stdioConfig} label="stdio configuration" format="JSON" />
        <h3>Connect over local HTTP</h3>
        <p>Start the server and keep this terminal open. For a project install, use <code>npx addfmb freeui-mcp --http</code>.</p>
        <Snippet text={runMcp + " --http"} label="server command" />
        <p>Choose <strong>Streamable HTTP</strong> in a client on the same computer and enter this URL. The server listens on loopback.</p>
        <div className="agent-url"><code>{localUrl}</code><CopyButton text={localUrl} label="Copy server URL" iconOnly /></div>
      </> : <>
        <h2>Connect {clients[tab]}</h2>
        <p>Run <code>npm install -g freeui-mcp</code> once with Node.js 22 or later, then register the server. {clients[tab]} can then launch FreeUI locally over stdio.</p>
        <Snippet text={register[tab]} label={"connect " + tab.toLowerCase()} />
        {tab === "Gemini" && <p>Open Gemini in a trusted project and run <code>gemini mcp list</code> in your terminal to check the connection.</p>}
        <h3>Try it in a conversation</h3>
        <p>Open a new session and ask {clients[tab]} to find something in the library.</p>
        <Snippet text={ask} label="example prompt" format="Prompt" />
      </>}
      <details className="agent-prep"><summary><ChevronRightIcon size={15} /> Work from a source checkout</summary>
        <p>To test catalog edits before a release, run these commands in the FreeUI repository with Node.js 24 or later.</p>
        <Snippet text={"npm ci\nnpm run build:catalog\nnpm exec --offline -- freeui list"} label="development commands" />
        <p>For local MCP changes, configure your client to run <code>node</code> with the absolute path to <code>packages/mcp/bin/freeui-mcp.mjs</code> in your checkout.</p>
      </details>
    </section>
  </article>;
}
