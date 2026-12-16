(() => {
  // Times are seconds from the beginning of each recording.
  const takes = [
    {
      id: "roof-rain", title: "Rain on a tin roof", group: "Weather", site: "Glasshouse loft",
      date: "18 October 2025", catalog: "WX-014", length: 222, channels: "Stereo · 48 kHz",
      notes: "A close pair under the eaves catches individual drops. The downpour thickens halfway through, then drains into a single gutter.",
      cues: [[0, "First drops on sheet metal"], [68, "Rain spreads across the roof"], [141, "Heavy shower"], [196, "Gutter trickle"]],
    },
    {
      id: "weather-vane", title: "Wind through a weather vane", group: "Weather", site: "Mill hill",
      date: "4 November 2025", catalog: "WX-022", length: 184, channels: "Mono · 96 kHz",
      notes: "A steady crosswind turns the vane in short bursts. Listen for the dry bearing between gusts.",
      cues: [[0, "Steady wind"], [32, "First bearing squeak"], [93, "Long gust"], [153, "Vane settles"]],
    },
    {
      id: "night-platform", title: "Last train at platform four", group: "Transit", site: "East terminus",
      date: "2 December 2025", catalog: "TR-006", length: 278, channels: "Stereo · 48 kHz",
      notes: "A fixed pair at the end of the platform captures brakes, a door chime, and the train pulling away into a quiet station.",
      cues: [[0, "Empty platform"], [49, "Brakes approach"], [107, "Door chime"], [194, "Train departs"]],
    },
    {
      id: "tram-bell", title: "Tram bell at the crossing", group: "Transit", site: "Market square",
      date: "9 September 2025", catalog: "TR-018", length: 89, channels: "Mono · 48 kHz",
      notes: "Two bell strikes cut through footsteps at a narrow crossing. Wheel noise trails off toward the market.",
      cues: [[0, "Foot traffic"], [18, "First bell"], [35, "Second bell"], [58, "Wheels recede"]],
    },
    {
      id: "shingle", title: "Shingle at low tide", group: "Shoreline", site: "North cove",
      date: "26 July 2025", catalog: "SH-003", length: 315, channels: "Stereo · 96 kHz",
      notes: "Receding waves sort pebbles into a rattling wash. The middle passage is the cleanest loop of surf.",
      cues: [[0, "Broad surf"], [86, "Pebble rattle"], [132, "Loop point"], [244, "Tide pool bubbles"]],
    },
    {
      id: "harbor-wires", title: "Harbor wires at dawn", group: "Shoreline", site: "Old pier",
      date: "14 August 2025", catalog: "SH-021", length: 157, channels: "Stereo · 48 kHz",
      notes: "Rigging taps an empty mast against a soft harbor wash. A distant foghorn enters just before the final minute.",
      cues: [[0, "Water against hull"], [27, "Rigging starts"], [91, "Distant foghorn"], [132, "Mast tapping alone"]],
    },
  ];
  const byId = id => document.getElementById(id);
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const duration = seconds => Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  const system = matchMedia("(prefers-color-scheme: dark)");
  const prefsKey = "freeui.field-recordings.v1";
  let saved = new Set(), theme;
  try {
    const prefs = JSON.parse(localStorage.getItem(prefsKey)) || {};
    if (Array.isArray(prefs.saved)) saved = new Set(prefs.saved);
    if (["dark","light"].includes(prefs.theme)) theme = prefs.theme;
  } catch { /* Optional on file origins. */ }
  function persist() {
    try { localStorage.setItem(prefsKey, JSON.stringify({ saved: [...saved], theme })); } catch { /* Works without storage. */ }
  }
  const themeButtons = document.querySelectorAll("[data-theme-toggle]");
  function applyTheme() {
    const active = theme || (system.matches ? "dark" : "light");
    document.documentElement.dataset.theme = active;
    const target = active === "light" ? "Dark" : "Light";
    for (const button of themeButtons) {
      button.textContent = target + " mode";
      button.setAttribute("aria-label", "Switch to " + target.toLowerCase() + " theme");
    }
  }
  for (const button of themeButtons) button.addEventListener("click", () => {
    theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(); persist();
  });
  system.addEventListener("change", applyTheme);
  applyTheme();

  function specs(take) {
    const values = [["Location", take.site], ["Recorded", take.date], ["Capture", take.channels], ["Duration", duration(take.length)]];
    return values.flatMap(([term, value]) => [element("dt", term), element("dd", value)]);
  }
  const list = byId("recordings"), details = document.querySelector(".details");
  const groups = new Map();
  for (const take of takes) {
    let group = groups.get(take.group);
    if (!group) {
      group = element("div");
      group.dataset.searchGroup = ""; group.setAttribute("role", "group"); group.setAttribute("aria-label", take.group);
      group.append(element("h2", take.group)); list.append(group); groups.set(take.group, group);
    }
    const option = element("button");
    option.type = "button"; option.setAttribute("role", "option"); option.tabIndex = -1;
    Object.assign(option.dataset, { searchOption: "", title: take.title, preview: take.id,
      keywords: [take.site, take.group, take.catalog, take.date, take.notes, take.channels, ...take.cues.map(cue => cue[1])].join(" "),
    });
    const sign = element("span", undefined, "mini-signal");
    sign.setAttribute("aria-hidden", "true");
    for (let bar = 0; bar < 5; bar++) sign.append(element("i"));
    const label = element("div"); label.append(element("b", take.title), element("small", take.site));
    option.append(sign, label, element("time", duration(take.length))); group.append(option);

    const pane = element("section");
    pane.dataset.searchPreview = take.id; pane.hidden = true;
    const properties = element("dl", undefined, "specs"); properties.append(...specs(take));
    const map = element("div", undefined, "cue-map"); map.setAttribute("aria-hidden", "true");
    for (const [time] of take.cues) { const tick = element("span"); tick.style.left = (time / take.length * 100) + "%"; map.append(tick); }
    pane.append(element("p", take.catalog + " / " + take.group, "eyebrow"), element("h2", take.title),
      element("p", take.notes), properties, map, element("span", take.cues.length + " cue points · " + duration(take.length), "cue-caption"));
    details.append(pane);
  }
  byId("total").textContent = takes.length + " recordings";

  let current;
  function reflectSaved() {
    const onList = saved.has(current.id);
    const button = byId("save");
    button.setAttribute("aria-pressed", String(onList)); button.textContent = onList ? "Saved ✓" : "Save take";
  }
  function renderSheet(take) {
    current = take;
    byId("sheet-id").textContent = take.catalog + " / " + take.group;
    byId("sheet-title").textContent = take.title; byId("sheet-notes").textContent = take.notes;
    byId("sheet-specs").replaceChildren(...specs(take));
    byId("sheet-cues").replaceChildren(...take.cues.map(([time, note]) => {
      const item = element("li"); item.append(element("time", duration(time)), element("span", note)); return item;
    }));
    const csv = [["Time", "Cue"], ...take.cues.map(([time, label]) => [duration(time), label])]
      .map(row => row.map(value => '"' + value.replaceAll('"', '""') + '"').join(",")).join("\r\n");
    const link = byId("export"); link.download = take.id + "-cues.csv"; link.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    reflectSaved();
  }
  byId("save").addEventListener("click", () => {
    if (saved.has(current.id)) saved.delete(current.id); else saved.add(current.id);
    reflectSaved(); persist();
  });
  const linked = takes.find(take => take.id === new URL(location.href).searchParams.get("take"));
  if (linked) document.body.dataset.searchHasDestination = "";
  renderSheet(linked || takes[0]);
  document.addEventListener("command-search-select", event => {
    const take = takes.find(item => item.id === event.detail.id);
    if (!take) return;
    renderSheet(take);
    const url = new URL(location.href); url.searchParams.set("take", take.id);
    try { history.replaceState(null, "", url); } catch { /* Some file origins restrict history updates. */ }
  });
})();
