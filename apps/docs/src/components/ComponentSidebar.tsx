import { useEffect, useRef, useState } from "react";
import { BooleanOnIcon, BroadcastIcon, CloudIcon, FileDirectoryIcon, GraphBarVerticalIcon, GraphIcon, HourglassIcon, HubotIcon, ImageIcon, NoteIcon, PersonIcon, PulseIcon, RowsIcon, SearchIcon, SingleSelectIcon, TableIcon, VerifiedIcon } from "@primer/octicons-react";
import type { chartCatalog } from "../examples/native-catalog";
import { RecessedInset } from "../../../../collections/network-overview/controls/recessed-inset";
import Fuse from "fuse.js/basic";
import { base, catalog, type Slug } from "../site";

const alphabetical = [...catalog].sort((a, b) => a.name.localeCompare(b.name, "en"));
const index = new Fuse(alphabetical, { keys: ["name", "navName", "symbol", "keywords", "category"], threshold: 0.5, ignoreLocation: true });
const categories = [...new Set(alphabetical.map(item => item.category))].sort();

const componentIcons = {
  "connection-badge": VerifiedIcon,
  "recessed-inset": SingleSelectIcon,
  "upload-hud": PulseIcon,
  "user-chip": PersonIcon,
  "aviation-stamps": ImageIcon,
  "project-stamps": ImageIcon,
  "paper-textures": RowsIcon,
  "sand-footer": ImageIcon,
  "cursor-robot": HubotIcon,
  "departures-board": TableIcon,
  folders: FileDirectoryIcon,
  "rain-window": CloudIcon,
  "receipt-printer": NoteIcon,
  "tea-timer": HourglassIcon,
  "turntable": BroadcastIcon,
  "vu-recorder": PulseIcon,
  "level-meter": GraphBarVerticalIcon,
  "rocker-switch": BooleanOnIcon,
  "shop-shutter": RowsIcon,
} satisfies Record<Exclude<Slug, typeof chartCatalog[number]["slug"]>, typeof RowsIcon>;

export function ComponentSidebar({ current }: { current?: Slug }) {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim();
  const matches = term ? index.search(term).map(hit => hit.item) : alphabetical;

  const groups = term
    ? [{ title: "Search results", items: matches }]
    : categories.map(title => ({ title, items: matches.filter(item => item.category === title) }));

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || document.querySelector("dialog[open]")) return;
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.closest("input, textarea, select"))) return;
      event.preventDefault();
      document.querySelector<HTMLButtonElement>('#sidebar-toggle[aria-expanded="false"]')?.click();
      requestAnimationFrame(() => search.current?.focus());
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  return <nav className="component-index" aria-label="Component navigation">
    <label className="index-search">
      <SearchIcon size={14} />
      <input ref={search} type="search" aria-label="Find a component" placeholder="Search components" value={query} onChange={event => setQuery(event.target.value)} />
      <kbd aria-hidden="true">/</kbd>
    </label>
    <div id="component-directory">
      <div className="index-groups">{groups.filter(group => group.items.length > 0).map(({ title, items }) =>
        <div key={title} className="index-group">
          <h2>{title}<span aria-hidden="true">{items.length}</span></h2>
          <ul className="index-links" aria-label={title}>{items.map(item => {
            const Icon = item.category === "Charts" ? GraphIcon : componentIcons[item.slug];
            const label = "navName" in item ? item.navName : item.name;
            return <li key={item.slug}>
              <a href={base + "/components/" + item.slug + "/"} title={label !== item.name ? item.name : undefined} aria-current={item.slug === current ? "page" : undefined}>
                <Icon size={12} /> {label}
              </a>
            </li>;
          })}</ul>
        </div>
      )}</div>
      {!matches.length && <div className="index-empty"><p>No matching components.</p><RecessedInset onClick={() => { setQuery(""); search.current?.focus(); }}>Clear search</RecessedInset></div>}
      <span className="sr-only" role="status">{matches.length} components found</span>
    </div>
  </nav>;
}
