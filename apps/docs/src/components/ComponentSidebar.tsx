import { useEffect, useRef, useState } from "react";
import {
  ArrowRightEndOnRectangleIcon, RectangleGroupIcon, ViewColumnsIcon, SquaresPlusIcon,
  AdjustmentsHorizontalIcon, ArrowTrendingDownIcon, Bars3BottomLeftIcon, Battery50Icon,
  CubeIcon, BuildingStorefrontIcon, CalendarDaysIcon, ChartBarIcon, ChatBubbleLeftRightIcon,
  CheckBadgeIcon, ClockIcon, CloudArrowUpIcon, CloudIcon, CpuChipIcon, FolderIcon, FunnelIcon,
  InboxArrowDownIcon, MagnifyingGlassIcon, MicrophoneIcon, MusicalNoteIcon,
  PresentationChartBarIcon, PrinterIcon, Squares2X2Icon,
  Square3Stack3DIcon, CommandLineIcon, SwatchIcon, TicketIcon, UserCircleIcon,
} from "@heroicons/react/16/solid";
import { RecessedInset } from "../../../../collections/network-overview/controls/recessed-inset";
import Fuse from "fuse.js/basic";
import { base, catalog, type Slug } from "../site";

const alphabetical = [...catalog].sort((a, b) => a.name.localeCompare(b.name, "en"));
const index = new Fuse(alphabetical, { keys: ["name", "navName", "symbol", "keywords", "category"], threshold: 0.5, ignoreLocation: true });
const categories = [...new Set(alphabetical.map(item => item.category))].sort();

const componentIcons: Partial<Record<Slug, typeof FolderIcon>> = {
  "mac-mini-hand": CpuChipIcon,
  "activity-skyline": CubeIcon,
  "koi-pond": SwatchIcon,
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
  "control-sidebar": ViewColumnsIcon,
  "edge-toggle-sidebar": RectangleGroupIcon,
  "liquid-glass-sidebar": ViewColumnsIcon,
  "cinema-footers": RectangleGroupIcon,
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
  "upload-hud": CloudArrowUpIcon,
  "user-activity-columns": PresentationChartBarIcon,
  "user-chip": UserCircleIcon,
  "vu-recorder": MicrophoneIcon,
};

const categoryIcons = {
  Backgrounds: SwatchIcon, Cards: TicketIcon, Charts: ChartBarIcon, Controls: AdjustmentsHorizontalIcon,
  Feedback: CheckBadgeIcon, Layout: ViewColumnsIcon, Marks: Squares2X2Icon, Widgets: CubeIcon,
} satisfies Record<typeof catalog[number]["category"], typeof FolderIcon>;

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
      <MagnifyingGlassIcon width={14} height={14} />
      <input ref={search} type="search" aria-label="Find a component" placeholder="Search components" value={query} onChange={event => setQuery(event.target.value)} />
      <kbd aria-hidden="true">/</kbd>
    </label>
    <div id="component-directory">
      <div className="index-groups">{groups.filter(group => group.items.length > 0).map(({ title, items }) =>
        <div key={title} className="index-group">
          <h2>{title}<span aria-hidden="true">{items.length}</span></h2>
          <ul className="index-links" aria-label={title}>{items.map(item => {
            const Icon = componentIcons[item.slug] ?? categoryIcons[item.category];
            const label = "navName" in item ? item.navName : item.name;
            return <li key={item.slug}>
              <a href={base + "/components/" + item.slug + "/"} title={label !== item.name ? item.name : undefined} aria-current={item.slug === current ? "page" : undefined}>
                <Icon width={14} height={14} /> {label}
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
