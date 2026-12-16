const track = document.querySelector(".timeline-cards");
if (track) {
  const [previous, next] = document.querySelectorAll(".timeline-track button");
  function update() {
    previous.disabled = track.scrollLeft < 2;
    next.disabled =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  for (const [button, direction] of [
    [previous, -1],
    [next, 1],
  ]) {
    button.addEventListener("click", () =>
      track.scrollBy({
        left: direction * (track.children[1].offsetLeft - track.children[0].offsetLeft),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      }),
    );
  }
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
}
