const tilt = matchMedia("(any-hover: hover) and (prefers-reduced-motion: no-preference)");

for (const card of document.querySelectorAll(".case")) {
  function reset() {
    delete card.dataset.tilt;
    card.style.removeProperty("--x");
    card.style.removeProperty("--y");
  }

  card.addEventListener("pointermove", event => {
    if (!tilt.matches || event.pointerType === "touch") return;
    // Measure the stationary wrapper so the tilt cannot shift its own center.
    const { left, top, width, height } = card.getBoundingClientRect();
    card.style.setProperty("--x", (event.clientX - left) / width * 2 - 1);
    card.style.setProperty("--y", (event.clientY - top) / height * 2 - 1);
    card.dataset.tilt = "";
  });

  card.addEventListener("pointerleave", reset);
  card.addEventListener("pointercancel", reset);
  tilt.addEventListener("change", reset);
}
