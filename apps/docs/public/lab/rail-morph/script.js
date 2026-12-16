const root = document.querySelector("#root");
const toggle = root.querySelector('[data-on="toggle"]');
let step = 0;
function change(next) {
  step = next;
  const collapsed = next === 1 || next === 2;
  root.classList.toggle("col", collapsed);
  root.classList.toggle("tipOn", next === 2);
  toggle.setAttribute("aria-expanded", String(!collapsed));
  toggle.setAttribute(
    "aria-label",
    collapsed ? "Expand sidebar" : "Collapse sidebar",
  );
}
toggle.addEventListener("click", () =>
  change(root.classList.contains("col") ? 0 : 1),
);
change(0);
animateSequence(() => change((step + 1) % 4), 1400);

// Hand the demo to the visitor after their first interaction.
function animateSequence(advance, delay) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let timer;
  let manual = false;
  function sync() {
    clearInterval(timer);
    if (!manual && !motion.matches && !document.hidden)
      timer = setInterval(advance, delay);
  }
  function stop() {
    manual = true;
    sync();
  }
  root.addEventListener("click", stop, { once: true });
  window.addEventListener("keydown", stop, { once: true });
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  sync();
}
