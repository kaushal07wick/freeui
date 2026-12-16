const root = document.querySelector("#root");
const toggle = root.querySelector('[data-on="toggle"]');
const sidebar = root.querySelector(".side");
function setOpen(open) {
  root.classList.toggle("closed", !open);
  sidebar.inert = !open;
  toggle.setAttribute("aria-expanded", String(open));
}
setOpen(true);
toggle.addEventListener("click", () =>
  setOpen(root.classList.contains("closed")),
);
animateSequence(() => setOpen(root.classList.contains("closed")), 3200);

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
