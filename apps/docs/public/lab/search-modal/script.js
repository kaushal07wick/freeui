(() => {
  const dialog = document.querySelector("[data-search-dialog]");
  const launcher = document.querySelector("[data-search-open]");
  const input = dialog.querySelector("[data-search-input]");
  const list = dialog.querySelector("[data-search-results]");
  const groups = [...list.querySelectorAll("[data-search-group]")];
  const rows = [...list.querySelectorAll("[data-search-option]")];
  const previews = [...dialog.querySelectorAll("[data-search-preview]")];
  const empty = dialog.querySelector("[data-search-empty]");
  const clear = dialog.querySelector("[data-search-clear]");
  const submit = dialog.querySelector("[data-search-submit]");
  const status = document.querySelector("[data-search-status]");
  const apple = /Mac|iPhone|iPad/.test(navigator.platform);
  let active;
  let visible = [];

  list.id ||= "command-search-results";
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-controls", list.id);
  input.setAttribute("aria-autocomplete", "list");
  rows.forEach((row, index) => {
    row.id ||= list.id + "-" + index;
    row.tabIndex = -1;
  });
  for (const key of document.querySelectorAll("[data-search-modifier]")) key.textContent = apple ? "⌘" : "Ctrl";
  for (const key of document.querySelectorAll("[data-shortcut]")) key.textContent = apple ? "⌘ K" : "Ctrl K";

  function highlight(row, scroll = false) {
    active = row;
    for (const option of rows) option.setAttribute("aria-selected", String(option === row));
    for (const pane of previews) pane.hidden = !row || pane.dataset.searchPreview !== row.dataset.preview;
    const emptyPane = dialog.querySelector("[data-search-preview-empty]");
    if (emptyPane) emptyPane.hidden = Boolean(row);
    if (row) {
      input.setAttribute("aria-activedescendant", row.id);
      if (scroll) row.scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
    if (submit) submit.disabled = !row;
  }

  function normalize(text) {
    return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
  }
  const labels = rows.map(row => normalize([row.dataset.title, row.dataset.keywords, row.closest("[data-search-group]")?.getAttribute("aria-label")].join(" ")));

  function filter() {
    const terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    visible = rows.filter((row, i) => {
      row.hidden = (!terms.length && Boolean(row.closest("[data-requires-query]"))) || !terms.every(term => labels[i].includes(term));
      return !row.hidden;
    });
    for (const group of groups) group.hidden = !group.querySelector("[data-search-option]:not([hidden])");
    empty.hidden = visible.length > 0;
    if (clear) clear.hidden = !input.value;
    highlight(visible[0]);
    list.scrollTop = 0;
  }

  function open() {
    if (!dialog.open) dialog.showModal();
    input.value = "";
    input.setAttribute("aria-expanded", "true");
    filter();
    input.focus({ preventScroll: true });
  }

  function choose(row) {
    if (!row || row.hidden) return;
    const title = row.dataset.title;
    dialog.close();
    if (status) status.textContent = "Selected " + title;
    dialog.dispatchEvent(new CustomEvent("command-search-select", {
      bubbles: true, detail: { id: row.dataset.preview || row.id, title, group: row.closest("[data-search-group]")?.getAttribute("aria-label") },
    }));
  }

  launcher.addEventListener("click", open);
  dialog.addEventListener("close", () => {
    input.setAttribute("aria-expanded", "false");
    launcher.focus({ preventScroll: true });
  });
  dialog.querySelector("[data-search-close]")?.addEventListener("click", () => dialog.close());
  let onBackdrop = false;
  dialog.addEventListener("pointerdown", event => { onBackdrop = event.target === dialog; });
  dialog.addEventListener("click", event => {
    if (onBackdrop && event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }
    onBackdrop = false;
  });
  input.addEventListener("input", filter);
  clear?.addEventListener("click", () => { input.value = ""; filter(); input.focus(); });
  submit?.addEventListener("click", () => choose(active));
  list.addEventListener("click", event => choose(event.target.closest("[data-search-option]")));
  list.addEventListener("pointermove", event => {
    const row = event.target.closest("[data-search-option]");
    if (row && row !== active && event.pointerType !== "touch") highlight(row);
  });
  list.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" && event.target.closest("[data-search-option]")) event.preventDefault();
  });

  document.addEventListener("keydown", event => {
    if (event.isComposing || event.defaultPrevented) return;
    const shortcut = (event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k";
    const slash = event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !event.target.closest("input, textarea, select, [contenteditable]");
    if (shortcut || (slash && !dialog.open)) {
      event.preventDefault();
      if (dialog.open) dialog.close(); else open();
      return;
    }
    if (dialog.open && event.key === "Escape") {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (!dialog.open || event.target !== input) return;
    if (event.key === "Enter") { event.preventDefault(); choose(active); }
    if (!visible.length || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const offset = event.key === "ArrowDown" ? 1 : -1;
    highlight(visible[(visible.indexOf(active) + offset + visible.length) % visible.length], true);
  });
  if (!document.body.hasAttribute("data-search-has-destination")) open();
})();
