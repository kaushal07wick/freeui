import { useId } from "react";
import { ChevronDownIcon, DownloadIcon } from "@primer/octicons-react";
import { base, cli, install } from "../site";
import { CopyButton } from "./CopyButton";

export function InstallOptions({ slug, standalone, sourceUrl }: { slug: string; standalone: boolean; sourceUrl?: string }) {
  const id = useId();
  const npm = standalone || sourceUrl
    ? `${install} && npm exec -- freeui add ${slug}`
    : install;
  const npx = `npx ${cli}@latest add ${slug}`;
  return <div className="install-options">
    <button type="button" popoverTarget={id} aria-label="Installation options"><b aria-hidden="true">npm</b> Install <ChevronDownIcon size={12} /></button>
    <freeui-popup id={id} popover="auto" class="install-menu" align-end="">
      {[["npm", npm, "Copy npm install"], ["npx", npx, "Copy npx command"]].map(([name, command, label]) =>
        <div key={name} className="install-command">
          <strong>{name}</strong><CopyButton text={command} label={label} iconOnly />
          <code>{command}</code>
        </div>
      )}
      {standalone && <a href={base + "/downloads/" + slug + ".zip"} download><DownloadIcon size={16} /> Download source ZIP</a>}
      {sourceUrl && <a href={sourceUrl}><DownloadIcon size={16} /> Get React source</a>}
    </freeui-popup>
  </div>;
}
