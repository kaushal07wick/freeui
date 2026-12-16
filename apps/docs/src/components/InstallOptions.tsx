import { ChevronDownIcon, DownloadIcon } from "@primer/octicons-react";
import { base, cli, install } from "../site";
import { CopyButton } from "./CopyButton";

export function InstallOptions({ slug, standalone, sourceUrl }: { slug: string; standalone: boolean; sourceUrl?: string }) {
  const npm = standalone || sourceUrl
    ? `${install} && npm exec -- freeui add ${slug}`
    : install;
  const npx = `npx ${cli}@latest add ${slug}`;
  return <details className="install-options"
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}
    onKeyDown={event => {
      if (event.key === "Escape" && event.currentTarget.open) {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
        event.stopPropagation();
      }
    }}>
    <summary aria-label="Installation options"><b aria-hidden="true">npm</b> Install <ChevronDownIcon size={12} /></summary>
    <div className="install-menu">
      {[["npm", npm, "Copy npm install"], ["npx", npx, "Copy npx command"]].map(([name, command, label]) =>
        <div key={name} className="install-command">
          <strong>{name}</strong><CopyButton text={command} label={label} iconOnly />
          <code>{command}</code>
        </div>
      )}
      {standalone && <a href={base + "/downloads/" + slug + ".zip"} download><DownloadIcon size={16} /> Download source ZIP</a>}
      {sourceUrl && <a href={sourceUrl}><DownloadIcon size={16} /> Get React source</a>}
    </div>
  </details>;
}
