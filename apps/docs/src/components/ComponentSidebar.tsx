import { useEffect, useRef, useState } from "react";
import Fuse from "fuse.js/basic";
import { base, catalog, type Slug } from "../site";

const alphabetical = [...catalog].sort((a, b) => a.name.localeCompare(b.name, "en"));
const index = new Fuse(alphabetical, { keys: ["name", "symbol"], threshold: 0.5, ignoreLocation: true });
const categories = [...new Set(alphabetical.map(item => item.category))].sort();

export function ComponentSidebar({ current }: { current?: Slug }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [expanded, setExpanded] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim();
  const matches = term ? index.search(term).map(hit => hit.item) : alphabetical;
  const visible = matches.filter(item => !category || item.category === category);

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
    <h2 className="index-heading">Component library</h2>
    <button className="index-toggle" type="button" aria-expanded={expanded} aria-controls="component-directory" onClick={() => setExpanded(!expanded)}>
      Browse components <span aria-hidden="true">{expanded ? "−" : "+"}</span>
    </button>
    <div id="component-directory">
      <label className="index-search">
        <span className="search-icon" aria-hidden="true" />
        <input ref={search} type="search" aria-label="Find a component" placeholder="Find a component…" value={query} onChange={event => setQuery(event.target.value)} />
        <kbd aria-hidden="true">/</kbd>
      </label>
      <div className="index-filter">
        <select aria-label="Filter by category" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All categories</option>{categories.map(name => <option key={name}>{name}</option>)}
        </select>
        <span aria-label={`${visible.length} components`}>{visible.length}</span>
      </div>
      <ul className="index-links">{visible.map(item => <li key={item.slug}>
        <a href={base + "/components/" + item.slug + "/"} aria-current={item.slug === current ? "page" : undefined} onClick={() => setExpanded(false)}>
          {item.name}
        </a>
      </li>)}</ul>
      {!visible.length && <div className="index-empty"><p>No matching components.</p><button type="button" onClick={() => { setQuery(""); setCategory(""); search.current?.focus(); }}>Clear filters</button></div>}
      <span className="sr-only" role="status">{visible.length} components found</span>
    </div>
  </nav>;
}
