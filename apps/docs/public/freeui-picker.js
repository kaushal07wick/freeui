// Shared by the component browser and standalone HTML examples.
(() => {
  if (customElements.get("freeui-picker")) return;

  class FreeUIPopup extends HTMLElement {
    connectedCallback() {
      this.addEventListener("toggle", this.onToggle);
    }
    disconnectedCallback() {
      this.removeEventListener("toggle", this.onToggle);
      this.stopTracking();
    }
    stopTracking() {
      this.listeners?.abort();
      this.observer?.disconnect();
      delete this.dataset.placed;
    }
    onToggle = () => {
      this.stopTracking();
      if (!this.matches(":popover-open")) return;
      const anchor = this.previousElementSibling;
      const place = () => {
        const view = window.visualViewport;
        const x = (view?.offsetLeft ?? 0) + 8;
        const y = (view?.offsetTop ?? 0) + 8;
        const width = Math.max(1, (view?.width ?? document.documentElement.clientWidth) - 16);
        const height = Math.max(1, (view?.height ?? document.documentElement.clientHeight) - 16);
        const rect = anchor.getBoundingClientRect();
        if (rect.bottom < y - 8 || rect.top > y + height + 8 || !anchor.getClientRects().length) {
          this.hidePopover();
          return;
        }
        this.style.maxWidth = width + "px";
        this.style.minWidth = Math.min(width, rect.width) + "px";
        const below = y + height - rect.bottom - 4;
        const above = rect.top - 4 - y;
        const idealHeight = Math.min(320, this.scrollHeight + this.offsetHeight - this.clientHeight);
        const up = below < idealHeight && above > below;
        this.style.maxHeight = Math.max(1, Math.min(320, height, up ? above : below)) + "px";
        const start = this.hasAttribute("align-end") ? rect.right - this.offsetWidth : rect.left;
        this.style.left = Math.max(x, Math.min(start, x + width - this.offsetWidth)) + "px";
        const top = up ? rect.top - 4 - this.offsetHeight : rect.bottom + 4;
        this.style.top = Math.max(y, Math.min(top, y + height - this.offsetHeight)) + "px";
        this.dataset.placed = "";
      };
      place();
      this.listeners = new AbortController();
      const options = { passive: true, signal: this.listeners.signal };
      window.addEventListener("blur", () => this.hidePopover(), options);
      const leave = event => {
        if (event.relatedTarget && !anchor.contains(event.relatedTarget) && !this.contains(event.relatedTarget)) this.hidePopover();
      };
      anchor.addEventListener("focusout", leave, options);
      this.addEventListener("focusout", leave, options);
      window.addEventListener("resize", place, options);
      document.addEventListener("scroll", place, { ...options, capture: true });
      window.visualViewport?.addEventListener("resize", place, options);
      window.visualViewport?.addEventListener("scroll", place, options);
      this.observer = new ResizeObserver(place);
      this.observer.observe(anchor);
    };
  }
  customElements.define("freeui-popup", FreeUIPopup);

  const template = document.createElement("template");
  template.innerHTML = `
    <style>
      :host { display: inline-block; min-width: 0; max-width: 100%; vertical-align: middle; }
      button { display: flex; align-items: center; gap: 8px; width: 100%; min-height: var(--picker-height, 36px);
        padding: 0 10px; box-sizing: border-box; border: 1px solid var(--picker-border, #dedfe2); border-radius: 7px;
        background: var(--picker-bg, #fff); color: var(--picker-ink, #292b30); cursor: pointer;
        font-family: inherit; font-size: 13px; font-weight: 550; line-height: 1.4; }
      button:hover, button[aria-expanded=true] { border-color: #b9bec6; background: #f4f5f7; color: #212329; }
      button:focus-visible { outline: 2px solid #244eb8; outline-offset: 2px; }
      button:disabled { cursor: default; opacity: .55; }
      .value { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: start; }
      svg { flex: none; }
      ::slotted([slot=icon]) { display: inline-flex; }
      freeui-popup { position: fixed; inset: auto; margin: 0; box-sizing: border-box; width: max-content;
        padding: 4px; border: 1px solid #dadde2; border-radius: 9px; background: #fff; color: #292b30;
        box-shadow: 0 4px 16px #161b291c; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin;
        font: 500 13px/1.4 system-ui, sans-serif; font-family: inherit; color-scheme: light; }
      freeui-popup:not([data-placed]) { visibility: hidden; }
      [role=option] { display: flex; align-items: center; justify-content: space-between; gap: 16px;
        min-height: 34px; padding: 4px 9px; box-sizing: border-box; border-radius: 5px; cursor: pointer;
        overflow-wrap: anywhere; }
      [role=option][data-active] { background: #eef2fa; color: #203d78; }
      [aria-selected=true]::after { content: ""; flex: none; width: 8px; height: 4px; border: solid currentColor;
        border-width: 0 0 1.6px 1.6px; transform: rotate(-45deg); }
      @media (pointer: coarse) { button, [role=option] { min-height: 44px; } }
      @media (forced-colors: active) { [data-active] { outline: 1px solid Highlight; outline-offset: -1px; } }
    </style>
    <button type="button" role="combobox" aria-haspopup="listbox" aria-controls="choices" aria-expanded="false" popovertarget="choices">
      <slot name="icon"></slot><span class="value"></span>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="m3 4.75 3 3 3-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <freeui-popup id="choices" popover="auto" role="listbox"></freeui-popup>`;

  class FreeUIPicker extends HTMLElement {
    connectedCallback() {
      if (!HTMLElement.prototype.showPopover) return;
      this.observer = new MutationObserver(() => this.sync());
      this.observer.observe(this, {subtree: true, childList: true, characterData: true, attributes: true,
        attributeFilter: ["data-value", "aria-label", "label", "selected", "disabled", "value"]});
      this.addEventListener("change", this.sync);
      this.sync();
    }
    disconnectedCallback() {
      this.observer?.disconnect();
      this.removeEventListener("change", this.sync);
    }
    sync = () => {
      this.select = this.querySelector("select");
      if (!this.select) return;
      if (!this.shadowRoot) {
        const root = this.attachShadow({mode: "open"});
        root.append(template.content.cloneNode(true));
        this.button = root.querySelector("button");
        this.menu = root.getElementById("choices");
        this.button.addEventListener("click", () => this.button.focus({preventScroll: true}));
        this.button.addEventListener("keydown", event => this.keydown(event));
        this.menu.addEventListener("toggle", () => {
          const open = this.menu.matches(":popover-open");
          this.button.setAttribute("aria-expanded", String(open));
          if (open) this.highlight(this.select.selectedIndex, true);
          else this.button.removeAttribute("aria-activedescendant");
        });
        this.menu.addEventListener("pointermove", event => {
          const row = event.target.closest("[role=option]");
          if (row && event.pointerType === "mouse") this.highlight(Number(row.dataset.index));
        });
        this.menu.addEventListener("mousedown", event => event.preventDefault());
        this.menu.addEventListener("click", event => {
          const row = event.target.closest("[role=option]");
          if (row) this.choose(Number(row.dataset.index));
        });
      }
      const label = this.select.getAttribute("aria-label");
      this.button.setAttribute("aria-label", label);
      this.menu.setAttribute("aria-label", label);
      this.button.disabled = this.select.disabled;
      this.button.querySelector(".value").textContent = this.select.selectedOptions[0]?.label ?? "";
      this.menu.replaceChildren(...Array.from(this.select.options, (option, i) => {
        const row = document.createElement("div");
        row.id = "option-" + i;
        row.dataset.index = i;
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", String(option.selected));
        row.textContent = option.label;
        return row;
      }));
    };
    highlight(index, scroll = false) {
      const row = this.menu.children[index];
      if (!row) return;
      this.menu.querySelector("[data-active]")?.removeAttribute("data-active");
      this.active = index;
      row.dataset.active = "";
      this.button.setAttribute("aria-activedescendant", row.id);
      if (scroll) row.scrollIntoView({block: "nearest"});
    }
    choose(index) {
      if (this.select.selectedIndex !== index) {
        this.select.selectedIndex = index;
        this.select.dispatchEvent(new Event("input", {bubbles: true}));
        this.select.dispatchEvent(new Event("change", {bubbles: true}));
      }
      this.menu.hidePopover();
    }
    keydown(event) {
      if (event.ctrlKey || event.metaKey || event.isComposing) return;
      const open = this.menu.matches(":popover-open");
      const index = open ? this.active ?? this.select.selectedIndex : this.select.selectedIndex;
      const last = this.select.length - 1;
      const key = event.key;
      if (key === "Tab") {
        if (open) this.choose(index);
        return;
      }
      if (key === "Escape") {
        if (open) { event.preventDefault(); this.menu.hidePopover(); }
        return;
      }
      if (key === " " || key === "Enter") {
        if (open) { event.preventDefault(); this.choose(index); }
        return;
      }
      let next;
      if (key === "ArrowDown") next = Math.min(index + 1, last);
      else if (key === "ArrowUp") next = Math.max(index - 1, 0);
      else if (key === "Home") next = 0;
      else if (key === "End") next = last;
      else if (key.length === 1 && !event.altKey) {
        const now = Date.now();
        this.searchText = (now - this.typedAt < 600 ? this.searchText : "") + key.toLowerCase();
        this.typedAt = now;
        next = Array.from(this.select.options).findIndex(option => option.label.toLowerCase().startsWith(this.searchText));
        if (next < 0) return;
      } else return;
      event.preventDefault();
      if (open) this.highlight(next, true);
      else if (key.startsWith("Arrow")) this.menu.showPopover();
      else this.choose(next);
    }
  }
  customElements.define("freeui-picker", FreeUIPicker);
})();
