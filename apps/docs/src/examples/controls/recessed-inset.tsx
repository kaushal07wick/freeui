import { useId, useRef, useState } from "react";
import { RecessedInset } from "../../../../../collections/network-overview/controls/recessed-inset";
import "./inset-sidebar.css";

// Phosphor Icons (MIT). The license accompanies the example.
const glyphs = {
  "Images": "M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM172,72a12,12,0,1,1-12,12A12,12,0,0,1,172,72Zm12,128H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V120.69l30.34-30.35a8,8,0,0,1,11.32,0L163.31,140,189,114.34a8,8,0,0,1,11.31,0L216,130.07V168Z",
  "Folders": "M224,64H154.67L126.93,43.2a16.12,16.12,0,0,0-9.6-3.2H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H192.89A15.13,15.13,0,0,0,208,200.89V184h16.89A15.13,15.13,0,0,0,240,168.89V80A16,16,0,0,0,224,64Zm0,104H208V112a16,16,0,0,0-16-16H122.67L94.93,75.2a16.12,16.12,0,0,0-9.6-3.2H72V56h45.33L147.2,78.4A8,8,0,0,0,152,80h72Z",
  "SquaresFour": "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z",
  "Star": "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z",
  "Users": "M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z",
  "MapPin": "M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z",
  "DownloadSimple": "M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z",
  "Export": "M216,112v96a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V112A16,16,0,0,1,56,96h64v48a8,8,0,0,0,16,0V96h64A16,16,0,0,1,216,112ZM136,43.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,69.66L120,43.31V96h16Z",
  "Tag": "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63ZM84,96A12,12,0,1,1,96,84,12,12,0,0,1,84,96Z",
  "Palette": "M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89ZM84,168a12,12,0,1,1,12-12A12,12,0,0,1,84,168Zm0-56a12,12,0,1,1,12-12A12,12,0,0,1,84,112Zm44-24a12,12,0,1,1,12-12A12,12,0,0,1,128,88Zm44,24a12,12,0,1,1,12-12A12,12,0,0,1,172,112Z",
  "Printer": "M240,96v80a8,8,0,0,1-8,8H200v32a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V184H24a8,8,0,0,1-8-8V96c0-13.23,11.36-24,25.33-24H56V40a8,8,0,0,1,8-8H192a8,8,0,0,1,8,8V72h14.67C228.64,72,240,82.77,240,96ZM72,72H184V48H72Zm112,88H72v48H184Zm16-44a12,12,0,1,0-12,12A12,12,0,0,0,200,116Z",
  "DotsThree": "M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z",
  "SidebarSimple": "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H88V56H216V200Z",
  "Moon": "M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z",
} as const;
const library = [
  ["All photos", "Images"],
  ["Albums", "Folders"],
  ["Contact sheets", "SquaresFour"],
  ["Selects", "Star"],
  ["People", "Users"],
  ["Places", "MapPin"],
] as const;
const transfers = [
  ["Imports", "DownloadSimple"],
  ["Exports", "Export"],
] as const;
const morePages = [
  ["Keywords", "Tag"],
  ["Color labels", "Palette"],
  ["Print sizes", "Printer"],
] as const;

function Glyph({ name }: { name: keyof typeof glyphs }) {
  return <svg viewBox="0 0 256 256" aria-hidden="true"><path d={glyphs[name]} /></svg>;
}

export default function Example() {
  const id = useId();
  const menu = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");
  const [expanded, setExpanded] = useState(true);
  const [dark, setDark] = useState(false);

  function choose(name: string) {
    setActive(name);
    menu.current?.hidePopover();
  }

  function row([name, icon]: readonly [string, keyof typeof glyphs]) {
    return <RecessedInset key={name} className="inset-rail-row" aria-label={name}
      title={expanded ? undefined : name} aria-current={active === name ? "page" : undefined}
      onClick={() => choose(name)}>
      <Glyph name={icon} /><span>{name}</span>
    </RecessedInset>;
  }

  return (
    <div className="inset-rail-well" data-theme={dark ? "dark" : "light"}>
      <aside className="inset-rail" data-expanded={expanded} aria-label="Control sidebar">
        <nav id={id + "-nav"} aria-label="Primary navigation">
          <div role="group" aria-label="Photo library">
            {library.map(row)}
            <RecessedInset id={id + "-trigger"} className="inset-rail-row inset-rail-more" aria-label="More"
              title={expanded ? undefined : "More"} popoverTarget={id + "-more"}
              data-selected={morePages.some(([name]) => name === active) || undefined}>
              <Glyph name="DotsThree" /><span>More</span>
            </RecessedInset>
          </div>
          <div className="inset-rail-transfers" role="group" aria-label="Transfers">
            {transfers.map(row)}
          </div>
        </nav>
        <button type="button" className="inset-rail-edge" aria-expanded={expanded} aria-controls={id + "-nav"}
          aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
          onClick={() => { menu.current?.hidePopover(); setExpanded(!expanded); }}>
          <Glyph name="SidebarSimple" />
        </button>
        <div ref={menu} id={id + "-more"} popover="auto" className="inset-rail-menu" aria-label="More library tools"
          onToggle={event => {
            if (event.newState !== "open" || !menu.current) return;
            const anchor = document.getElementById(id + "-trigger")!.getBoundingClientRect();
            const panel = event.currentTarget;
            panel.style.left = Math.max(4, Math.min(anchor.right + 10, window.innerWidth - panel.offsetWidth - 4)) + "px";
            panel.style.top = Math.max(4, Math.min(anchor.top, window.innerHeight - panel.offsetHeight - 4)) + "px";
            panel.querySelector("button")?.focus({ preventScroll: true });
          }}>
          {morePages.map(row)}
          <RecessedInset className="inset-rail-row" aria-pressed={dark} onClick={() => setDark(!dark)}>
            <Glyph name="Moon" /><span>Dark theme</span>
          </RecessedInset>
        </div>
      </aside>
    </div>
  );
}
