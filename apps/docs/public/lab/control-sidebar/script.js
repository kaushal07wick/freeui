(() => {
  const rail = document.querySelector(".control-sidebar");
  const nav = rail.querySelector("nav");
  const edge = rail.querySelector(".cs-edge");
  const more = rail.querySelector("#cs-more");
  const tip = rail.querySelector(".cs-tip");
  const appearance = rail.querySelector(".cs-theme");
  const menus = [...rail.querySelectorAll(".cs-menu")];
  const triggers = [...rail.querySelectorAll("[popovertarget]")];
  const links = [...rail.querySelectorAll("nav a, .cs-menu a")];

  function setTheme(dark) {
    rail.dataset.theme = dark ? "dark" : "light";
    appearance.setAttribute("aria-pressed", String(dark));
  }
  const media = matchMedia("(prefers-color-scheme: dark)");
  let manualTheme = false;
  setTheme(media.matches);
  media.addEventListener("change", () => { if (!manualTheme) setTheme(media.matches); });
  appearance.addEventListener("click", () => {
    manualTheme = true;
    setTheme(rail.dataset.theme !== "dark");
  });

  function selectLink() {
    const active = links.find(link => link.hash === location.hash) || links[0];
    for (const link of links) {
      if (link === active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    const moreTrigger = rail.querySelector('[popovertarget="cs-more"]');
    moreTrigger.toggleAttribute("data-selected", more.contains(active));
    const row = more.contains(active) ? moreTrigger : active;
    for (const group of nav.querySelectorAll(".cs-group")) {
      const index = [...group.querySelectorAll(".cs-row")].indexOf(row);
      group.querySelector(".cs-indicator").hidden = index < 0;
      if (index >= 0) group.style.setProperty("--index", index);
    }
  }
  addEventListener("hashchange", selectLink);
  selectLink();

  function place(panel, trigger) {
    const anchor = trigger.getBoundingClientRect();
    const { width, height } = panel.getBoundingClientRect();
    const account = trigger.classList.contains("cs-account") && panel !== tip;
    let x = account ? anchor.left : anchor.right + 10;
    if (!account && x + width > innerWidth && anchor.left >= width + 10) x = anchor.left - width - 10;
    const y = account ? anchor.top - height - 6 : anchor.top + (panel === tip ? (anchor.height - height) / 2 : 0);
    panel.style.left = Math.max(4, Math.min(x, innerWidth - width - 4)) + "px";
    panel.style.top = Math.max(4, Math.min(y, innerHeight - height - 4)) + "px";
  }

  function dismiss() {
    for (const panel of [...menus, tip]) if (panel.matches(":popover-open")) panel.hidePopover();
  }
  for (const trigger of triggers) {
    const panel = trigger.popoverTargetElement;
    panel.addEventListener("toggle", () => {
      const open = panel.matches(":popover-open");
      trigger.setAttribute("aria-expanded", String(open));
      if (open) {
        tip.hidePopover();
        place(panel, trigger);
        panel.querySelector("a,button").focus({ preventScroll: true });
      }
    });
  }
  more.addEventListener("click", event => {
    if (event.target.closest("a")) more.hidePopover();
  });
  let tipAnchor;
  nav.addEventListener("scroll", () => {
    for (const panel of menus) if (panel.matches(":popover-open")) panel.hidePopover();
    if (!tip.matches(":popover-open")) return;
    const anchor = tipAnchor.getBoundingClientRect();
    const bounds = nav.getBoundingClientRect();
    if (anchor.bottom <= bounds.top || anchor.top >= bounds.bottom) tip.hidePopover();
    else place(tip, tipAnchor);
  }, { passive: true });
  addEventListener("resize", dismiss);

  function showTip(event) {
    const button = event.target.closest(".cs-row,.cs-account");
    if (!button || rail.dataset.expanded === "true" || menus.some(menu => menu.matches(":popover-open"))) return;
    tipAnchor = button;
    tip.textContent = button.getAttribute("aria-label");
    tip.showPopover();
    place(tip, button);
  }
  for (const type of ["pointerover","focusin"]) rail.addEventListener(type, showTip);
  rail.addEventListener("pointerout", event => {
    if (tipAnchor !== document.activeElement && !tipAnchor?.contains(event.relatedTarget)) tip.hidePopover();
  });
  rail.addEventListener("focusout", () => tip.hidePopover());
  rail.addEventListener("keydown", event => { if (event.key === "Escape") tip.hidePopover(); });

  function setExpanded(expanded) {
    rail.dataset.expanded = String(expanded);
    edge.setAttribute("aria-expanded", String(expanded));
    edge.setAttribute("aria-label", expanded ? "Collapse sidebar" : "Expand sidebar");
    dismiss();
  }
  setExpanded(!matchMedia("(max-width: 600px)").matches);

  let drag;
  let skipClick = false;
  edge.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    skipClick = false;
    drag = { id: event.pointerId, x: event.clientX, open: rail.dataset.expanded === "true" };
    edge.setPointerCapture(event.pointerId);
    edge.dataset.dragging = "";
  });
  edge.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    const distance = event.clientX - drag.x;
    if (Math.abs(distance) < 16) return;
    skipClick = true;
    setExpanded(distance > 0);
  });
  function finish(event) {
    if (drag?.id !== event.pointerId) return;
    if (event.type !== "pointerup") {
      setExpanded(drag.open);
      skipClick = true;
    }
    drag = undefined;
    delete edge.dataset.dragging;
  }
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) edge.addEventListener(type, finish);
  edge.addEventListener("click", event => {
    if (!skipClick || event.detail === 0) setExpanded(rail.dataset.expanded !== "true");
    skipClick = false;
  });
})();
