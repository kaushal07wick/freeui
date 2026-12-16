import { useEffect, useRef, useState } from "react";
import {
  ArrowRightEndOnRectangleIcon, RectangleGroupIcon, ViewColumnsIcon, SquaresPlusIcon,
  AdjustmentsHorizontalIcon, ArrowTrendingDownIcon, Bars3BottomLeftIcon, Battery50Icon,
  CubeIcon, BuildingStorefrontIcon, CalendarDaysIcon, ChartBarIcon, ChatBubbleLeftRightIcon,
  CheckBadgeIcon, ClockIcon, CloudArrowUpIcon, CloudIcon, CpuChipIcon, FolderIcon, FunnelIcon,
  InboxArrowDownIcon, MagnifyingGlassIcon, MicrophoneIcon, MusicalNoteIcon, PaperAirplaneIcon,
  PowerIcon, PresentationChartBarIcon, PrinterIcon, QrCodeIcon, SignalIcon, Squares2X2Icon,
  Square3Stack3DIcon, CommandLineIcon, SunIcon, SwatchIcon, TicketIcon, UserCircleIcon,
} from "@heroicons/react/16/solid";
import { RecessedInset } from "../../../../collections/network-overview/controls/recessed-inset";
import Fuse from "fuse.js/basic";
import { base, catalog, type Slug } from "../site";

const alphabetical = [...catalog].sort((a, b) => a.name.localeCompare(b.name, "en"));
const index = new Fuse(alphabetical, { keys: ["name", "navName", "symbol", "keywords", "category"], threshold: 0.5, ignoreLocation: true });
const categories = [...new Set(alphabetical.map(item => item.category))].sort();

const componentIcons = {
  "activity-skyline": CubeIcon,
  "aviation-stamps": PaperAirplaneIcon,
  "connection-badge": CheckBadgeIcon,
  "conversion-columns": ChartBarIcon,
  "cursor-robot": CpuChipIcon,
  "customer-dot-matrix": Squares2X2Icon,
  "departures-board": CalendarDaysIcon,
  folders: FolderIcon,
  "device-blueprint": Square3Stack3DIcon,
  "glyph-scramble-footer": CommandLineIcon,
  "level-meter": SignalIcon,
  "paper-textures": SwatchIcon,
  "payments-funnel": FunnelIcon,
  "portfolio-range": AdjustmentsHorizontalIcon,
  "product-segmented-bars": Bars3BottomLeftIcon,
  "cobalt-glass-sign-in": ArrowRightEndOnRectangleIcon,
  "liquid-glass-sidebar": ViewColumnsIcon,
  "cinema-footers": RectangleGroupIcon,
  "pixel-story-card": SquaresPlusIcon,
  "project-stamps": TicketIcon,
  "rain-window": CloudIcon,
  "receipt-printer": PrinterIcon,
  "recessed-inset": InboxArrowDownIcon,
  "retention-step": ArrowTrendingDownIcon,
  "rocker-switch": PowerIcon,
  "sand-footer": SunIcon,
  "shop-shutter": BuildingStorefrontIcon,
  "support-ticket-bubbles": ChatBubbleLeftRightIcon,
  "task-progress-fill": Battery50Icon,
  "tea-timer": ClockIcon,
  "transaction-dot-matrix": QrCodeIcon,
  turntable: MusicalNoteIcon,
  "upload-hud": CloudArrowUpIcon,
  "user-activity-columns": PresentationChartBarIcon,
  "user-chip": UserCircleIcon,
  "vu-recorder": MicrophoneIcon,
} satisfies Record<Slug, typeof FolderIcon>;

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
            const Icon = componentIcons[item.slug];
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
