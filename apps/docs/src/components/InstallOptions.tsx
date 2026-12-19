import { useId } from "react";
import { ChevronDownIcon, DownloadIcon, TerminalIcon } from "@primer/octicons-react";
import { base, cli, inPublishedCli, install, registryUrl } from "../site";
import { CopyButton } from "./CopyButton";

const nativeReactExports: Readonly<Partial<Record<string, string>>> = {
  "koi-pond": "KoiPond", folders: "Folders", "sand-footer": "SandFooter",
};

export function InstallOptions({ slug, standalone, sourceUrl }: { slug: string; standalone: boolean; sourceUrl?: string }) {
  const id = useId();
  const namedExport = nativeReactExports[slug];
  const npm = (standalone || sourceUrl) && !namedExport
    ? `${install} && npm exec -- freeui add ${slug}`
    : install;
  const npx = `npx ${cli}@latest add ${slug}`;
  const commands = inPublishedCli(slug) ? [["npm", npm, "Copy npm install"], ["npx", npx, "Copy npx command"]] : [];
  commands.push(["shadcn", `npx shadcn@latest add ${registryUrl(slug)}`, "Copy shadcn command"]);
  return <div className="install-options">
    <button type="button" popoverTarget={id} aria-label="Installation options"><b aria-hidden="true">npm</b> Install <ChevronDownIcon size={12} /></button>
    <freeui-popup id={id} popover="auto" class="install-menu" align-end="">
      {commands.map(([name, command, label]) =>
        <div key={name} className="install-command">
          <strong>{name}</strong><CopyButton text={command} label={label} iconOnly />
          <code>{command}</code>
          {name === "npm" && namedExport && <code>{`import { ${namedExport} } from "@kaushal1234/freeui";`}</code>}
        </div>
      )}
      <a href={base + "/guides/cli-mcp/"}><TerminalIcon size={16} /> CLI &amp; MCP setup</a>
      {standalone && <a href={base + "/downloads/" + slug + ".zip"} download><DownloadIcon size={16} /> Download source ZIP</a>}
      {sourceUrl && <a href={sourceUrl}><DownloadIcon size={16} /> Get React source</a>}
    </freeui-popup>
  </div>;
}
