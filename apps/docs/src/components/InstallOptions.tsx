import { ChevronDownIcon, DownloadIcon } from "@primer/octicons-react";
import { base, install } from "../site";
import { CopyButton } from "./CopyButton";

export function InstallOptions({ slug, standalone, sourceUrl }: { slug: string; standalone: boolean; sourceUrl?: string }) {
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
      {standalone
        ? <a href={base + "/downloads/" + slug + ".zip"} download><DownloadIcon size={16} /> Download source ZIP</a>
        : sourceUrl ? <a href={sourceUrl}><DownloadIcon size={16} /> Get React source</a>
        : <CopyButton text={install} label="Copy GitHub release install" />}
      <ul aria-label="Upcoming package options">
        <li>npm registry <small>Coming soon</small></li>
        <li>npx CLI <small>Coming soon</small></li>
      </ul>
    </div>
  </details>;
}
