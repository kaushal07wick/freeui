(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const glyphs = "!<>-_/[]{}=+*^?#%&";

  for (const link of document.querySelectorAll(".glyph-link")) {
    const label = link.querySelector("span");
    if (!label) continue;
    const original = label.textContent;
    const letters = Array.from(original);
    if (!link.hasAttribute("aria-label")) link.setAttribute("aria-label", original);
    label.setAttribute("aria-hidden", "true");

    let timer;
    function scramble() {
      if (timer !== undefined || reduced.matches) return;
      let resolved = 0;
      timer = setInterval(() => {
        resolved += 0.45;
        if (reduced.matches || resolved >= letters.length) {
          clearInterval(timer);
          timer = undefined;
          label.textContent = original;
          return;
        }
        label.textContent = letters.map((letter, index) =>
          index < resolved || /\s/.test(letter) ? letter : glyphs[Math.floor(Math.random() * glyphs.length)]
        ).join("");
      }, 28);
    }
    link.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") scramble();
    });
    link.addEventListener("focus", scramble);
  }
})();
