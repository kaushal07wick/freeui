(() => {
  const dialog = document.getElementById("projectDialog");
  if (!dialog) return;
  const artwork = dialog.querySelector(".stamp-dialog-art");
  const copy = dialog.querySelector(".stamp-dialog-copy");
  const close = dialog.querySelector(".stamp-dialog-close");
  const visual = dialog.querySelector(".stamp-dialog-visual");
  const content = dialog.querySelector(".stamp-dialog-content");
  const stack = dialog.querySelector(".stamp-dialog-stack");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let selected, opener, flight;

  const cards = [...document.querySelectorAll("#film-stamps .project-card")];
  function open(card, trigger) {
    if (dialog.open) return;
    dialog.dataset.stamp = card.dataset.stamp;
    artwork.dataset.stamp = card.dataset.stamp;
    artwork.replaceChildren(card.querySelector(".stamp-face").cloneNode(true));
    const info = card.querySelector(".project-info").cloneNode(true);
    info.querySelector("h3").id = "projectDialogTitle";
    copy.replaceChildren(info);
    stack.replaceChildren(
      card.querySelector(".project-stack-template").content.cloneNode(true),
    );
    (card.dataset.stamp === "edition" ? content : visual).append(stack);
    selected = card;
    opener = trigger;
    card.classList.add("is-detached");
    dialog.showModal();
    dialog.scrollTop = 0;
    close.focus({ preventScroll: true });
    if (!reduced.matches && artwork.animate) {
      flight = artwork.animate(
        [
          { transform: "translateY(22px) scale(.96)", opacity: 0 },
          { transform: "translateY(0) scale(1)", opacity: 1 },
        ],
        { duration: 800, easing: "cubic-bezier(.16,1,.3,1)" },
      );
    }
  }
  cards.forEach((card) => {
    card
      .querySelector(".stamp-open")
      .addEventListener("click", (event) => open(card, event.currentTarget));
    card.addEventListener("click", (event) => {
      if (
        !event.target.closest("a,button") &&
        (event.pointerType === "touch" || matchMedia("(hover: none)").matches)
      )
        open(card, card);
    });
    card.addEventListener("dblclick", (event) => {
      if (!event.target.closest("a,button")) {
        event.preventDefault();
        open(card, card);
      }
    });
    card.addEventListener("keydown", (event) => {
      if (
        event.target === card &&
        (event.key === "Enter" || event.key === " ")
      ) {
        event.preventDefault();
        open(card, card);
      }
    });
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => {
    flight?.cancel();
    flight = null;
    selected?.classList.remove("is-detached");
    selected = null;
    opener?.focus({ preventScroll: true });
    opener = null;
  });
  reduced.addEventListener("change", (event) => {
    if (event.matches) flight?.cancel();
  });
})();
