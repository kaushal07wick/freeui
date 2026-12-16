import { useState } from "react";
import { RecessedInset } from "../../../../../collections/network-overview/controls/recessed-inset";

export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 12, padding: 16 }}>
      <RecessedInset aria-pressed={pinned} onClick={() => setPinned(!pinned)}>
        {pinned ? "Added to watchlist" : "Save Fight Club"}
      </RecessedInset>
      <RecessedInset disabled>Disabled</RecessedInset>
    </div>
  );
}
