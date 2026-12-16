// Files artwork and sheet choreography adapted from Glass Dock.
function mountGlassFolder(folder) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const { signal } = controller;
  let frame = 0;
  let progress = 0;

  function draw(value) {
    progress = value;
    folder.style.setProperty("--open", value.toFixed(4));
  }

  function resetTilt() {
    folder.style.removeProperty("--tilt-x");
    folder.style.removeProperty("--tilt-y");
  }

  folder.addEventListener("click", () => {
    const opening = folder.getAttribute("aria-pressed") === "false";
    folder.setAttribute("aria-pressed", String(opening));
    const target = Number(opening);
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      draw(target);
      return;
    }

    const start = progress;
    const startedAt = performance.now();
    const duration = opening ? 750 : 550;
    function tick(now) {
      const t = Math.min(1, (now - startedAt) / duration);
      const eased = opening
        ? 1 - Math.exp(-5.5 * t) * Math.cos(8 * t) * (1 - t * t)
        : t * t * t * (t * (6 * t - 15) + 10);
      draw(start + (target - start) * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }, { signal });

  folder.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || reducedMotion.matches) return;
    const bounds = folder.getBoundingClientRect();
    const position = Math.max(
      -1,
      Math.min(1, (2 * (event.clientX - bounds.left)) / bounds.width - 1),
    );
    folder.style.setProperty("--tilt-y", `${position * 16}deg`);
    folder.style.setProperty("--tilt-x", `${Math.abs(position) * -5}deg`);
  }, { signal });
  folder.addEventListener("pointerleave", resetTilt, { signal });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      cancelAnimationFrame(frame);
      draw(Number(folder.getAttribute("aria-pressed") === "true"));
      resetTilt();
    }
  }, { signal });
  return () => {
    cancelAnimationFrame(frame);
    controller.abort();
  };
}

// Classic scripts mount the standalone demo. ES module consumers supply their own root.
if (typeof window !== "undefined" && window.mountGlassFolder === mountGlassFolder) {
  document.querySelectorAll(".glass-folder").forEach(mountGlassFolder);
}
