import { useEffect, useRef, useState } from "react";
import {
  BookOpenIcon, ArrowRightEndOnRectangleIcon, RectangleGroupIcon, ViewColumnsIcon, SquaresPlusIcon,
  AdjustmentsHorizontalIcon, ArrowTrendingDownIcon, Bars3BottomLeftIcon, Battery50Icon,
  CubeIcon, BuildingStorefrontIcon, CalendarDaysIcon, ChartBarIcon, ChatBubbleLeftRightIcon,
  CheckBadgeIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon, CloudArrowUpIcon, CloudIcon, CpuChipIcon, FolderIcon, FunnelIcon,
  InboxArrowDownIcon, MagnifyingGlassIcon, MicrophoneIcon, MusicalNoteIcon,
  PresentationChartBarIcon, PrinterIcon, Squares2X2Icon,
  Square3Stack3DIcon, CommandLineIcon, SwatchIcon, TicketIcon, UserCircleIcon,
} from "@heroicons/react/16/solid";
import { RecessedInset } from "../../../../collections/network-overview/controls/recessed-inset";
import Fuse from "fuse.js/basic";
import { base, browseCatalog, browseHref, catalogSections, inCatalogSection, markGallery, marks, sectionFor, type BrowseSlug, type CatalogSection } from "../site";

const alphabetical = [...browseCatalog].sort((a, b) => a.name.localeCompare(b.name, "en"));
const index = new Fuse([...alphabetical, ...marks], { keys: ["name", "navName", "symbol", "keywords", "category"], threshold: 0.5, ignoreLocation: true });
const categories = [...new Set(alphabetical.map(item => item.category))].sort();
type Category = typeof browseCatalog[number]["category"];

const groups = categories.flatMap<{ title: string; section: CatalogSection; items: typeof alphabetical }>(title => {
  const items = alphabetical.filter(item => item.category === title);
  if (title === "Backgrounds") {
    const animated = (item: typeof browseCatalog[number]) => item.slug === "koi-pond" || item.slug === "sand-footer";
    return [
      { title: "Animated", section: title, items: items.filter(animated) },
      { title: "Still", section: title, items: items.filter(item => !animated(item)) },
    ];
  }
  return [{ title, section: sectionFor(title), items: title === "Footers"
    ? alphabetical.filter(item => inCatalogSection(item, "Footers")) : items }];
});

const newComponents = new Set<BrowseSlug>(["menu-bar", "confidential-folder", "dynamic-info", "io-knob", "social-links-button"]);

const componentIcons: Partial<Record<BrowseSlug, typeof FolderIcon>> = {
  "mac-mini-hand": CpuChipIcon,
  "confidential-folder": FolderIcon,
  "dynamic-info": UserCircleIcon,
  "io-knob": AdjustmentsHorizontalIcon,
  "social-links-button": ChatBubbleLeftRightIcon,
  "menu-bar": AdjustmentsHorizontalIcon,
  "activity-skyline": CubeIcon,
  "koi-pond": SwatchIcon,
  "assistant-orb": ChatBubbleLeftRightIcon,
  "connection-badge": CheckBadgeIcon,
  "conversion-columns": ChartBarIcon,
  "cursor-robot": CpuChipIcon,
  "customer-dot-matrix": Squares2X2Icon,
  "departures-board": CalendarDaysIcon,
  folders: FolderIcon,
  "device-blueprint": Square3Stack3DIcon,
  "glyph-scramble-footer": CommandLineIcon,
  "paper-textures": SwatchIcon,
  "payments-funnel": FunnelIcon,
  "portfolio-range": AdjustmentsHorizontalIcon,
  "product-segmented-bars": Bars3BottomLeftIcon,
  "grain-gradient-sign-in": ArrowRightEndOnRectangleIcon,
  "cobalt-glass-sign-in": ArrowRightEndOnRectangleIcon,
  "split-flap-board": Squares2X2Icon,
  "search-modal": MagnifyingGlassIcon,
  "bi-search-modal-with-detail": ViewColumnsIcon,
  "control-sidebar": ViewColumnsIcon,
  "pixel-story-card": SquaresPlusIcon,
  stamps: TicketIcon,
  "halftone-case-cards": RectangleGroupIcon,
  "halftone-storm-cloud": CloudIcon,
  "halftone-type-specimen": Bars3BottomLeftIcon,
  "halftone-wordmark-footer": RectangleGroupIcon,
  "rain-window": CloudIcon,
  "receipt-printer": PrinterIcon,
  "recessed-inset": InboxArrowDownIcon,
  "retention-step": ArrowTrendingDownIcon,
  "shop-shutter": BuildingStorefrontIcon,
  "support-ticket-bubbles": ChatBubbleLeftRightIcon,
  "task-progress-fill": Battery50Icon,
  "tea-timer": ClockIcon,
  turntable: MusicalNoteIcon,
  "vinyl-player": MusicalNoteIcon,
  "upload-hud": CloudArrowUpIcon,
  "user-activity-columns": PresentationChartBarIcon,
  "user-chip": UserCircleIcon,
  "vu-recorder": MicrophoneIcon,
};

const categoryIcons = {
  Backgrounds: SwatchIcon, Cards: TicketIcon, Charts: ChartBarIcon, Controls: AdjustmentsHorizontalIcon,
  Feedback: CheckBadgeIcon, Footers: RectangleGroupIcon, Layout: ViewColumnsIcon, Marks: Squares2X2Icon, Widgets: CubeIcon,
} satisfies Record<Category, typeof FolderIcon>;
const sectionIcons = { Components: Square3Stack3DIcon, Backgrounds: categoryIcons.Backgrounds, Footers: categoryIcons.Footers };

export function ComponentSidebar({ current }: { current?: BrowseSlug }) {
  const item = browseCatalog.find(entry => entry.slug === current) ?? marks.find(entry => entry.slug === current);
  const currentSection = item && sectionFor(item.category);
  const [section, setSection] = useState<CatalogSection | undefined>(currentSection);
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim();
  const results = term ? index.search(term).map(hit => hit.item) : [];
  const visibleGroups = term ? [{ title: "Search results", items: results }] : groups.filter(group => group.section === section);
  const atRoot = !section && !term;
  const title = term ? "Search results" : section ?? "Library";

  useEffect(() => {
    setSection(previous => current === "sand-footer" && previous === "Footers" ? previous : currentSection);
    if (!current) setQuery("");
  }, [current, currentSection]);

  function browse(next?: CatalogSection) {
    const focusId = next ? "index-back" : "index-" + (section ?? "Components");
    setSection(next);
    setQuery("");
    requestAnimationFrame(() => document.getElementById(focusId)?.focus());
  }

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
    <noscript><a href={base + "/components/"}>Browse the component library</a></noscript>
    <div className="index-toolbar">
      <div className="index-heading">
        <h2 aria-label={title}>{atRoot ? title : <button id="index-back" className="index-back" type="button" aria-label={title + " – back to categories"} title="Back to categories" onClick={() => browse()}>
          <ChevronLeftIcon width={16} height={16} /> {title}
        </button>}</h2>
      </div>
      <label className="index-search">
        <MagnifyingGlassIcon width={14} height={14} />
        <input ref={search} type="search" aria-label="Find a component" placeholder="Search components" value={query} onChange={event => setQuery(event.target.value)} />
        <kbd aria-hidden="true">/</kbd>
      </label>
    </div>
    <div id="component-directory" key={term ? "results" : section ?? "root"}>
      {atRoot ? <>
        <ul className="index-links index-sections" aria-label="Catalog categories">
          {catalogSections.map(name => {
            const Icon = sectionIcons[name];
            return <li key={name}><button type="button" id={"index-" + name} onClick={() => browse(name)}>
              <Icon width={14} height={14} /> {name} <ChevronRightIcon width={14} height={14} />
            </button></li>;
          })}
        </ul>
        <ul className="index-links index-guides" aria-label="Guides">
          <li><a href={base + "/guides/cli-mcp/"}><CommandLineIcon width={14} height={14} /> CLI &amp; MCP</a></li>
          <li><a href={base + "/guides/installation/"}><BookOpenIcon width={14} height={14} /> Docs</a></li>
        </ul>
      </> : <div className="index-groups">{visibleGroups.filter(group => group.items.length > 0).map(group =>
        <div key={group.title} className="index-group">
          {group.title !== title && <h3>{group.title}<span aria-hidden="true">{group.items.length}</span></h3>}
          <ul className="index-links" aria-label={group.title}>{group.items.map(item => {
            const Icon = componentIcons[item.slug] ?? categoryIcons[item.category];
            const label = "navName" in item ? item.navName : item.name;
            return <li key={item.slug}>
              <a href={browseHref(item)} title={label !== item.name ? item.name : undefined} aria-current={item.slug === current || (item.slug === markGallery.slug && marks.some(mark => mark.slug === current)) ? "page" : undefined}>
                <Icon width={14} height={14} /> {label}
                {newComponents.has(item.slug) && <> <span className="index-new">New</span></>}
              </a>
            </li>;
          })}</ul>
        </div>
      )}</div>}
      {term && !results.length && <div className="index-empty"><p>No matching components.</p><RecessedInset onClick={() => { setQuery(""); search.current?.focus(); }}>Clear search</RecessedInset></div>}
      <span className="sr-only" role="status">{term && results.length + " components found"}</span>
    </div>
  </nav>;
}
