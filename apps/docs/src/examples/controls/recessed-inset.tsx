import { useState } from "react";
import { RecessedInset } from "../../../../../collections/network-overview/controls/recessed-inset";
import "./inset-sidebar.css";

const sections = [
  { name: "Home", path: "m3 10 9-7 9 7v10h-6v-6H9v6H3z" },
  { name: "Screenings", path: "M3 5h18v12H3z M12 17v4 M8 21h8" },
  { name: "Film reels", path: "M21 11a9 9 0 1 0-9 9h8 M10 7h.1 M15.5 10h.1 M13 15h.1 M7.5 12h.1" },
  { name: "Reports", path: "M4 20h16 M6 16v-4 M12 16V5 M18 16V9" },
];

export default function Example() {
  const [active, setActive] = useState("Home");
  const [dark, setDark] = useState(true);

  return (
    <div className="inset-rail-well" data-theme={dark ? "dark" : "light"}>
      <aside className="inset-rail" aria-label="Reel Archive sidebar">
        <header className="inset-rail-brand">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="12.5" /><circle cx="16" cy="16" r="8" />
            <circle cx="16" cy="16" r="2.5" fill="currentColor" stroke="none" />
          </svg>
          Reel Archive
        </header>
        <nav aria-label="Archive navigation">
          {sections.map(({ name, path }) => (
            <RecessedInset key={name} aria-current={active === name ? "page" : undefined} onClick={() => setActive(name)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
              {name}
            </RecessedInset>
          ))}
        </nav>
        <footer>
          <RecessedInset aria-pressed={dark} onClick={() => setDark(!dark)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" /></svg>
            Dark mode<span className="inset-rail-switch" aria-hidden="true" />
          </RecessedInset>
        </footer>
      </aside>
    </div>
  );
}
