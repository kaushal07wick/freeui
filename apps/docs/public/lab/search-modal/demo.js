(() => {
  const groups = [
    { name: "Editions", type: "Edition", icon: "edition" },
    { name: "Contributors", type: "Contributor", icon: "person" },
    { name: "Collections", type: "Collection", icon: "collection" },
  ];
  const records = [
    {
      id: "coastal-almanac", title: "Coastal Almanac", group: "Editions", meta: "No. 04",
      description: "Tide marks, ferry routes, and handwritten weather logs from four small harbours. A foldout map follows the shoreline walked for this edition.",
      facts: [["Format", "Stitched softcover"], ["Extent", "64 pages"], ["Illustrations", "Mara Vale"]],
      related: ["mara-vale", "field-notebooks"],
    },
    {
      id: "shape-of-type", title: "The Shape of Type", group: "Editions", meta: "No. 07",
      description: "Eighteen lettering studies pair shopfront photographs with redrawings of the letters. Margin notes record which shapes survived the move from paint to print.",
      facts: [["Format", "Thread-sewn booklet"], ["Extent", "48 pages"], ["Editor", "Noah Ellis"]],
      related: ["noah-ellis", "type-specimens"],
    },
    {
      id: "mara-vale", title: "Mara Vale", group: "Contributors", meta: "Illustration",
      description: "Mara works from sketchbooks kept on coastal walks. Her ink drawings and annotated route maps appear in Coastal Almanac.",
      facts: [["Practice", "Field illustration"], ["Working medium", "Pen and ink"]],
      related: ["coastal-almanac", "field-notebooks"],
    },
    {
      id: "noah-ellis", title: "Noah Ellis", group: "Contributors", meta: "Editing",
      description: "Noah edits studies of vernacular lettering, tracing letterforms back to the signs, tools, and printing methods that shaped them.",
      facts: [["Practice", "Type research"], ["Working medium", "Photographs and proofs"]],
      related: ["shape-of-type", "type-specimens"],
    },
    {
      id: "field-notebooks", title: "Field notebooks", group: "Collections", meta: "Observation",
      description: "Editions made from observations recorded on location. Follow a notebook from the first sketch to the published map.",
      facts: [["Subject", "Landscape and place"], ["Featured edition", "Coastal Almanac"]],
      related: ["coastal-almanac", "mara-vale"],
    },
    {
      id: "type-specimens", title: "Type specimens", group: "Collections", meta: "Letterforms",
      description: "Studies of everyday lettering in print. The collection brings finished specimens together with the people who edited them.",
      facts: [["Subject", "Lettering and typography"], ["Featured edition", "The Shape of Type"]],
      related: ["shape-of-type", "noah-ellis"],
    },
  ];
  const byId = new Map(records.map(record => [record.id, record]));
  const list = document.querySelector("[data-search-results]");

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS(svg.namespaceURI, "use");
    use.setAttribute("href", "#icon-" + name);
    svg.setAttribute("aria-hidden", "true");
    svg.append(use);
    return svg;
  }

  for (const group of groups) {
    const section = element("div", "", "ws-group");
    section.dataset.searchGroup = "";
    section.setAttribute("role", "group");
    section.setAttribute("aria-label", group.name);
    const heading = element("h2", group.name);
    heading.setAttribute("aria-hidden", "true");
    section.append(heading);
    for (const record of records.filter(record => record.group === group.name)) {
      const option = element("button", "", "ws-item");
      option.type = "button";
      option.setAttribute("role", "option");
      option.dataset.searchOption = "";
      option.dataset.preview = record.id;
      option.dataset.title = record.title;
      option.dataset.keywords = [record.meta, record.description, ...record.facts.flat()].join(" ");
      const enter = element("kbd", "↵", "ws-enter");
      enter.setAttribute("aria-hidden", "true");
      option.append(icon(group.icon), element("span", record.title, "ws-name"), element("small", record.meta), enter);
      section.append(option);
    }
    list.append(section);
  }

  const home = {
    title: "Print library",
    description: "Browse the studio’s print editions, meet their contributors, and follow the collections that connect them.",
    facts: [], related: records.map(record => record.id),
  };
  function showPage() {
    const id = location.hash.slice(1);
    const record = byId.get(id) || home;
    const group = groups.find(group => group.name === record.group);
    document.body.toggleAttribute("data-search-has-destination", Boolean(group) || id === "library");
    document.getElementById("page-title").textContent = record.title;
    document.querySelector("[data-page-kind]").textContent = group?.type || "Library";
    document.querySelector("[data-page-description]").textContent = record.description;
    document.title = record.title + " · Studio index";
    const facts = document.querySelector("[data-page-facts]");
    facts.replaceChildren();
    facts.hidden = !record.facts.length;
    for (const [label, value] of record.facts) {
      const pair = element("div");
      pair.append(element("dt", label), element("dd", value));
      facts.append(pair);
    }
    document.getElementById("related-heading").textContent = record === home ? "Browse the index" : "Related entries";
    const links = document.querySelector("[data-related-links]");
    links.replaceChildren();
    for (const relatedId of record.related) {
      const entry = byId.get(relatedId);
      const group = groups.find(group => group.name === entry.group);
      const link = element("a");
      link.href = "#" + entry.id;
      link.append(icon(group.icon), element("span", entry.title), icon("arrow"));
      links.append(link);
    }
  }
  document.addEventListener("command-search-select", event => {
    if (byId.has(event.detail.id)) location.hash = event.detail.id;
  });
  window.addEventListener("hashchange", showPage);
  showPage();

  const system = matchMedia("(prefers-color-scheme: dark)");
  let choice;
  function applyTheme() {
    const theme = choice || (system.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    for (const button of document.querySelectorAll("[data-theme-choice]")) {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
    }
  }
  for (const group of document.querySelectorAll("[data-appearance]")) {
    for (const [theme, label, glyph] of [["light", "Light", "sun"], ["dark", "Dark", "moon"]]) {
      const button = element("button");
      button.type = "button";
      button.dataset.themeChoice = theme;
      button.setAttribute("aria-label", label + " theme");
      button.title = label + " theme";
      button.append(icon(glyph), element("span", label));
      button.addEventListener("click", () => { choice = theme; applyTheme(); });
      group.append(button);
    }
  }
  system.addEventListener("change", applyTheme);
  applyTheme();
})();
