import { useEffect, useRef, useState } from "react";
import Fuse from "fuse.js/basic";
import { base, catalog, type Slug } from "../site";

const alphabetical = [...catalog].sort((a, b) => a.name.localeCompare(b.name, "en"));
const index = new Fuse(alphabetical, { keys: ["name", "symbol"], threshold: 0.5, ignoreLocation: true });
const categories = [...new Set(alphabetical.map(item => item.category))].sort();

const iconPaths: Record<Slug, string> = {
  button: "M4 7h16v10H4z M9 12h6",
  checkbox: "M4 4h16v16H4z M8 12l3 3 5-6",
  "copy-button": "M8 8h12v13H8z M5 16H3V3h12v2",
  disclosure: "M3 5h18v14H3z M7 10l3 3 3-3",
  "level-meter": "M4 19v-4h3v4z M10 19v-9h3v9z M16 19V5h3v14z",
  "rocker-switch": "M8 7h8a5 5 0 010 10H8A5 5 0 018 7z M17 12a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
  "shop-shutter": "M3 4h18v16H3z M4 8h16 M4 12h16 M9 16h6",
  "status-badge": "M6 7h12l4 5-4 5H6l-4-5z M8 12h.1 M12 12h5",
  "step-slider": "M3 12h7 M14 12h7 M10 8h4v8h-4z",
  "text-field": "M3 6h18v12H3z M7 9v6 M6 9h2 M6 15h2",
};

export function ComponentSidebar({ current }: { current?: Slug }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [expanded, setExpanded] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim();
  const matches = term ? index.search(term).map(hit => hit.item) : alphabetical;
  const visible = matches.filter(item => !category || item.category === category);

  const groups = term
    ? [{ title: "Search results", items: visible }]
    : categories.map(title => ({ title, items: visible.filter(item => item.category === title) }));

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || document.querySelector("dialog[open]")) return;
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.closest("input, textarea, select"))) return;
      event.preventDefault();
      setExpanded(true);
      requestAnimationFrame(() => search.current?.focus());
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  return <nav className="component-index" aria-label="Component navigation" data-expanded={expanded}>
    <h2 className="index-heading">Components</h2>
    <button className="index-toggle" type="button" aria-expanded={expanded} aria-controls="component-directory" onClick={() => setExpanded(!expanded)}>
      Browse components <span aria-hidden="true">{expanded ? "−" : "+"}</span>
    </button>
    <div id="component-directory">
      <label className="index-search">
        <span className="search-icon" aria-hidden="true" />
        <input ref={search} type="search" aria-label="Find a component" placeholder="Search components" value={query} onChange={event => setQuery(event.target.value)} />
        <kbd aria-hidden="true">/</kbd>
      </label>
      <div className="index-filter">
        <select aria-label="Filter by category" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All categories</option>{categories.map(name => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div className="index-groups">{groups.filter(group => group.items.length > 0).map(({ title, items }) =>
        <div key={title} className="index-group">
          <h3>{title}<span aria-hidden="true">{items.length}</span></h3>
          <ul className="index-links" aria-label={title}>{items.map(item => <li key={item.slug}>
            <a href={base + "/components/" + item.slug + "/"} aria-current={item.slug === current ? "page" : undefined} onClick={() => setExpanded(false)}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={iconPaths[item.slug]} />
              </svg>
              {item.name}
            </a>
          </li>)}</ul>
        </div>
      )}</div>
      {!visible.length && <div className="index-empty"><p>No matching components.</p><button type="button" onClick={() => { setQuery(""); setCategory(""); search.current?.focus(); }}>Clear filters</button></div>}
      <span className="sr-only" role="status">{visible.length} components found</span>
    </div>
  </nav>;
}
