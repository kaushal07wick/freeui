import { useId } from "react";
import { ChevronDownIcon, DownloadIcon, TerminalIcon } from "@primer/octicons-react";
import { base, cli, install } from "../site";
import { CopyButton } from "./CopyButton";

export function InstallOptions({ slug, standalone, sourceUrl }: { slug: string; standalone: boolean; sourceUrl?: string }) {
  const id = useId();
  const npm = standalone || sourceUrl
    ? `${install} && npm exec -- freeui add ${slug}`
    : install;
  const npx = `npx ${cli}@latest add ${slug}`;
  const commands = import.meta.env.DEV
    ? [["Dev checkout", `npm exec --offline -- freeui add ${slug}`, "Copy local install command"]]
    : [["npm", npm, "Copy npm install"], ["npx", npx, "Copy npx command"]];
  return <div className="install-options">
    <button type="button" popoverTarget={id} aria-label="Installation options"><b aria-hidden="true">npm</b> Install <ChevronDownIcon size={12} /></button>
    <freeui-popup id={id} popover="auto" class="install-menu" align-end="">
      {commands.map(([name, command, label]) =>
        <div key={name} className="install-command">
          <strong>{name}</strong><CopyButton text={command} label={label} iconOnly />
          <code>{command}</code>
        </div>
      )}
      <a href={base + "/guides/cli-mcp/"}><TerminalIcon size={16} /> CLI &amp; MCP setup</a>
      {import.meta.env.DEV && <a href={base + "/guides/installation/"}>Install the published npm package</a>}
      {standalone && <a href={base + "/downloads/" + slug + ".zip"} download><DownloadIcon size={16} /> Download source ZIP</a>}
      {sourceUrl && <a href={sourceUrl}><DownloadIcon size={16} /> Get React source</a>}
    </freeui-popup>
  </div>;
}
