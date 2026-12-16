import { useState } from "react";
import { ConnectionBadge, type ConnectionState } from "../../../../../collections/network-overview/controls/connection-badge";

const connectionStates: ConnectionState[] = ["online", "live", "offline", "degraded", "pending", "unknown"];

export default function Example() {
  const [compact, setCompact] = useState(false);
  return (
    <div style={{ display: "grid", gap: 18, justifyItems: "center", padding: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
        {connectionStates.map(state => <ConnectionBadge key={state} state={state} compact={compact} />)}
      </div>
      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
        <input type="checkbox" checked={compact} onChange={event => setCompact(event.target.checked)} />
        Compact badges
      </label>
    </div>
  );
}
