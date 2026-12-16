import { useState } from "react";
import { RecessedInset } from "../../../../../collections/network-overview/controls/recessed-inset";
import snapshot from "./dashboard-snapshot.webp?url";
import "./snapshot-viewer.css";

export default function Example() {
  const [detail, setDetail] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <figure className="snapshot-viewer">
      <figcaption>
        <div><strong>Fight Club</strong><span>Dashboard snapshot</span></div>
        <RecessedInset aria-pressed={saved} onClick={() => setSaved(!saved)}>
          <svg viewBox="0 0 16 16" aria-hidden="true" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.25">
            <path d="M4 2.5h8v11l-4-2.7L4 13.5z" />
          </svg>
          {saved ? "Saved" : "Save snapshot"}
        </RecessedInset>
      </figcaption>
      <div className="snapshot-image" data-detail={detail}>
        <img src={snapshot} width="1368" height="864" alt={detail
          ? "Enlarged dashboard sidebar showing the selected Home row and recessed Screenings row."
          : "Fight Club projection dashboard with its navigation rail, throughput graph, and screening breakdown."} />
      </div>
      <div className="snapshot-toolbar">
        <div role="group" aria-label="Snapshot view">
          <RecessedInset aria-pressed={!detail} onClick={() => setDetail(false)}>Full view</RecessedInset>
          <RecessedInset aria-pressed={detail} onClick={() => setDetail(true)}>Sidebar detail</RecessedInset>
        </div>
        <RecessedInset disabled={!detail && !saved} onClick={() => { setDetail(false); setSaved(false); }}>Reset</RecessedInset>
      </div>
    </figure>
  );
}
