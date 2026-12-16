import { useState } from "react";
import { createRoot } from "react-dom/client";
import { ConnectionBadge, RecessedInset, type ConnectionState } from "./index";

const statuses: ConnectionState[] = ["online", "live", "offline", "degraded", "pending", "unknown"];

function Preview() {
  const [pinned, setPinned] = useState(false);
  const [compact, setCompact] = useState(false);
  return <>
    <h1>Connection controls</h1>
    <section><h2>Connection badge</h2>
      <div className="controls">{statuses.map(state => <ConnectionBadge key={state} state={state} compact={compact} />)}</div>
    </section>
    <section><h2>Recessed inset</h2>
      <div className="controls">
        <RecessedInset aria-pressed={compact} onClick={() => setCompact(!compact)}>Compact badges</RecessedInset>
        <RecessedInset aria-pressed={pinned} onClick={() => setPinned(!pinned)}>Pin to toolbar</RecessedInset>
        <RecessedInset disabled>Disabled</RecessedInset>
      </div>
    </section>
  </>;
}
createRoot(document.getElementById("root")!).render(<Preview />);
